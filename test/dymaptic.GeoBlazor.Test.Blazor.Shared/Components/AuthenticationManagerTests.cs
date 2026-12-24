using dymaptic.GeoBlazor.Model;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Configuration;
using System.Reflection;
using System.Text.Json;
using System.Text.Json.Serialization;


namespace dymaptic.GeoBlazor.Test.Blazor.Shared.Components;

/*
 * -------------------------------------------------------------------------
 *  CONFIGURATION SETUP (appsettings.json / user-secrets / CI env vars)
 * -------------------------------------------------------------------------
 * These tests read the following keys from IConfiguration:
 *
 *   TestPortalAppId          -> App ID registered in your Enterprise Portal
 *   TestPortalUrl            -> Your Portal base URL (either https://host OR https://host/portal)
 *   TestPortalClientSecret   -> Client secret for the Portal app registration
 *
 *   TestAGOAppId             -> App ID registered in ArcGIS Online
 *   TestAGOUrl               -> ArcGIS Online base URL (use https://www.arcgis.com)
 *   TestAGOClientSecret      -> Client secret for the AGOL app registration
 *
 *   TestApplicationBaseUrl   -> (Optional) Base address for local HTTP calls if needed
 *
 * NOTES:
 * - You need SEPARATE app registrations for AGOL and for Enterprise Portal if you test both.
 * - For AGOL, use TestAGOUrl = https://www.arcgis.com   (do NOT append /portal)
 * - For Enterprise, TestPortalUrl should be https://yourserver/portal
 *
 * Recommended: keep secrets out of source control using .NET user-secrets:
 *
 *   dotnet user-secrets init
 *   dotnet user-secrets set "TestPortalAppId" "<your-portal-app-id>"
 *   dotnet user-secrets set "TestPortalUrl" "https://yourserver/portal"
 *   dotnet user-secrets set "TestPortalClientSecret" "<your-portal-secret>"
 *
 *   dotnet user-secrets set "TestAGOAppId" "<your-agol-app-id>"
 *   dotnet user-secrets set "TestAGOUrl" "https://www.arcgis.com"
 *   dotnet user-secrets set "TestAGOClientSecret" "<your-agol-secret>"
 *
 * Example appsettings.Development.json (non-secret values only):
 * {
 *   "TestPortalUrl": "https://yourserver/portal",
 *   "TestAGOUrl": "https://www.arcgis.com",
 *   "TestApplicationBaseUrl": "https://localhost:7143"
 * }
 *
 * In CI, set these as environment variables instead:
 *   TestPortalAppId, TestPortalUrl, TestPortalClientSecret,
 *   TestAGOAppId, TestAGOUrl, TestAGOClientSecret, TestApplicationBaseUrl
 *
 * -------------------------------------------------------------------------
 */
[IsolatedTest]
[CICondition(ConditionMode.Exclude)]
[TestCategory("AutomationExclude")]
[TestClass]
public class AuthenticationManagerTests : TestRunnerBase
{
    [Inject]
    public required AuthenticationManager AuthenticationManager { get; set; }

    [Inject]
    public required IConfiguration Configuration { get; set; }

    [TestInitialize]
    public void Init() => ResetAuthManager();

    [TestCleanup]
    public void Cleanup() => ResetAuthManager();

    [TestMethod]
    public async Task TestRegisterOAuthWithArcGISPortal()
    {
        // Skip if OAuth credentials are not configured (e.g., in Docker/CI environments)
        string? appId = Configuration["TestPortalAppId"];
        string? portalUrl = Configuration["TestPortalUrl"];
        string? clientSecret = Configuration["TestPortalClientSecret"];

        if (string.IsNullOrEmpty(appId) || string.IsNullOrEmpty(portalUrl) || string.IsNullOrEmpty(clientSecret))
        {
            Assert.Inconclusive("Skipping: TestPortalAppId, TestPortalUrl, or TestPortalClientSecret not configured. " +
                "These OAuth tests require credentials that are not available in Docker/CI environments.");

            return;
        }

        AuthenticationManager.ExcludeApiKey = true;
        AuthenticationManager.AppId = appId;
        AuthenticationManager.PortalUrl = portalUrl;

        TokenResponse tokenResponse = await RequestTokenAsync(clientSecret);
        Assert.IsTrue(tokenResponse.Success, tokenResponse.ErrorMessage);

        await AuthenticationManager.RegisterToken(tokenResponse.AccessToken!, tokenResponse.Expires!.Value);

        string? retrievedToken = await AuthenticationManager.GetCurrentToken();
        Assert.AreEqual(tokenResponse.AccessToken, retrievedToken);

        AuthenticationManager.TokenExpirationDateTime = null;
        DateTime? expired = await AuthenticationManager.GetTokenExpirationDateTime();
        Assert.IsNotNull(expired);
        Assert.AreEqual(tokenResponse.Expires, expired);
    }

    [CICondition(ConditionMode.Exclude)]
    [TestMethod]
    public async Task TestRegisterOAuthWithArcGISOnline()
    {
        // Skip if OAuth credentials are not configured (e.g., in Docker/CI environments)
        string? appId = Configuration["TestAGOAppId"];
        string? portalUrl = Configuration["TestAGOUrl"];
        string? clientSecret = Configuration["TestAGOClientSecret"];

        if (string.IsNullOrEmpty(appId) || string.IsNullOrEmpty(portalUrl) || string.IsNullOrEmpty(clientSecret))
        {
            Assert.Inconclusive("Skipping: TestAGOAppId, TestAGOUrl, or TestAGOClientSecret not configured. " +
                "These OAuth tests require credentials that are not available in Docker/CI environments.");

            return;
        }

        AuthenticationManager.ExcludeApiKey = true;
        AuthenticationManager.AppId = appId;
        AuthenticationManager.PortalUrl = portalUrl;

        TokenResponse tokenResponse = await RequestTokenAsync(clientSecret);
        Assert.IsTrue(tokenResponse.Success, tokenResponse.ErrorMessage);

        await AuthenticationManager.RegisterToken(tokenResponse.AccessToken!, tokenResponse.Expires!.Value);

        string? retrievedToken = await AuthenticationManager.GetCurrentToken();
        Assert.AreEqual(tokenResponse.AccessToken, retrievedToken);

        AuthenticationManager.TokenExpirationDateTime = null;
        DateTime? expired = await AuthenticationManager.GetTokenExpirationDateTime();
        Assert.IsNotNull(expired);
        Assert.AreEqual(tokenResponse.Expires, expired);
    }

    /// <summary>
    ///     Requests a new ArcGIS token using client credentials.
    /// </summary>
    private async Task<TokenResponse> RequestTokenAsync(string clientSecret)
    {
        var tokenUrlBase = AuthenticationManager.PortalUrl;
        var tokenUrl = $"{tokenUrlBase}/sharing/rest/oauth2/token";

        var parameters = new Dictionary<string, string>
        {
            { "f", "json" },
            { "client_id", AuthenticationManager.AppId! },
            { "client_secret", clientSecret },
            { "grant_type", "client_credentials" },
            { "expiration", "1440" }
        };

        var request = new HttpRequestMessage(HttpMethod.Post, tokenUrl)
        {
            Content = new FormUrlEncodedContent(parameters)
        };

        using HttpClient httpClient = new();
        httpClient.BaseAddress = new Uri(NavigationManager.BaseUri);

        HttpResponseMessage response = await httpClient.SendAsync(request);

        string content = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            return new TokenResponse(false, null, null,
                "Request failed with status code: " + response.StatusCode);
        }

        ArcGisError? errorCheck = JsonSerializer.Deserialize<ArcGisError>(content);

        if (errorCheck?.Error != null)
        {
            // Name the server's own reason: the machine-readable code plus the message. Without it the caller
            // reads the generic "verify your ArcGISAppId..." text below and cannot tell a rejected client id
            // from a wrong portal url.
            string detail = string.IsNullOrEmpty(errorCheck.Error.ErrorCode)
                ? errorCheck.Error.Message ?? string.Empty
                : $"{errorCheck.Error.ErrorCode}: {errorCheck.Error.Message}";

            return new TokenResponse(false, null, null,
                $"Error {errorCheck.Error.Code}: {detail}");
        }

        ArcGISTokenResponse? token = JsonSerializer.Deserialize<ArcGISTokenResponse>(content);

        if (token?.AccessToken == null)
        {
            return new TokenResponse(false, null, null,
                "Please verify your ArcGISAppId, ArcGISClientSecret, and ArcGISPortalUrl values.");
        }

        TokenResponse tokenResponse = new TokenResponse(true, token.AccessToken,
            DateTimeOffset.FromUnixTimeSeconds(token.ExpiresIn).UtcDateTime);

        return tokenResponse;
    }

    private void ResetAuthManager()
    {
        var t = typeof(AuthenticationManager);

        // clear cached config-derived values
        t.GetField("_appId", BindingFlags.Instance | BindingFlags.NonPublic)!.SetValue(AuthenticationManager, null);
        t.GetField("_portalUrl", BindingFlags.Instance | BindingFlags.NonPublic)!.SetValue(AuthenticationManager, null);
        t.GetField("_apiKey", BindingFlags.Instance | BindingFlags.NonPublic)?.SetValue(AuthenticationManager, null);

        t.GetField("_trustedServers", BindingFlags.Instance | BindingFlags.NonPublic)
            ?.SetValue(AuthenticationManager, null);
        t.GetField("_fontsUrl", BindingFlags.Instance | BindingFlags.NonPublic)?.SetValue(AuthenticationManager, null);

        // drop the JS interop module so Initialize() recreates it with fresh values
        t.GetField("_module", BindingFlags.Instance | BindingFlags.NonPublic)?.SetValue(AuthenticationManager, null);

        // public fields
        AuthenticationManager.TokenExpirationDateTime = null;
        AuthenticationManager.ExcludeApiKey = false;
    }

    /// <summary>
    ///     The response from the request for an ArcGIS token, including success notification and error messages.
    /// </summary>
    public record TokenResponse(bool Success, string? AccessToken, DateTime? Expires, string? ErrorMessage = null);

    /// <summary>
    ///     JSON representation of the ArcGIS token response.
    /// </summary>
    public record ArcGISTokenResponse
    {
        [JsonPropertyName("access_token")]
        public string? AccessToken { get; init; }

        [JsonPropertyName("expires_in")]
        public int ExpiresIn { get; init; }
    }

    /// <summary>
    ///     JSON representation of an error response from the ArcGIS API. Every member is annotated because
    ///     ArcGIS writes the names in lower case and System.Text.Json matches them case-sensitively by default:
    ///     without the annotations the whole `error` object deserialized to null, so every OAuth failure reported
    ///     the generic "Please verify your ArcGISAppId, ArcGISClientSecret, and ArcGISPortalUrl values" text and
    ///     discarded the server's own reason.
    /// </summary>
    public record ArcGisError([property: JsonPropertyName("error")] ErrorDetails? Error);

    public record ErrorDetails(
        [property: JsonPropertyName("code")] int Code,
        [property: JsonPropertyName("message")] string? Message,
        [property: JsonPropertyName("error")] string? ErrorCode = null);
}