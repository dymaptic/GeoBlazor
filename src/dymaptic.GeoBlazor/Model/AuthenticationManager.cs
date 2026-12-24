namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Manager for all authentication-related tasks, tokens, and keys
/// </summary>
public class AuthenticationManager
{
    /// <summary>
    ///     Default Constructor
    /// </summary>
    /// <param name="jsRuntime">
    ///     Injected JavaScript Runtime reference
    /// </param>
    /// <param name="jsModuleManager">
    ///     Injected JavaScript Module Manager reference
    /// </param>
    /// <param name="configuration">
    ///     Injected configuration object
    /// </param>
    public AuthenticationManager(IJSRuntime jsRuntime, JsModuleManager jsModuleManager, IConfiguration configuration)
    {
        _jsRuntime = jsRuntime;
        _jsModuleManager = jsModuleManager;
        _configuration = configuration;
    }

    /// <summary>
    ///     Get or set the OAuth App ID.
    /// </summary>
    public string? AppId
    {
        get
        {
            if (string.IsNullOrWhiteSpace(_appId))
            {
                _appId = _configuration["ArcGISAppId"];
            }

            return _appId;
        }
        set
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                _appId = value;
            }
        }
    }

    /// <summary>
    ///     The ArcGIS Enterprise Portal URL, only required if using Enterprise authentication.
    /// </summary>
    /// <remarks>
    ///     Typically ends with "/portal".
    /// </remarks>
    public string? PortalUrl
    {
        get
        {
            if (string.IsNullOrWhiteSpace(_portalUrl))
            {
                string? fromConfig = _configuration["ArcGISPortalUrl"];
                _portalUrl = fromConfig?.TrimEnd('/');
            }

            return _portalUrl;
        }
        set
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                _portalUrl = value.TrimEnd('/');
            }
        }
    }

    /// <summary>
    ///     Get or set the ArcGIS Application Api Key.
    /// </summary>
    public string? ApiKey
    {
        get
        {
            if (string.IsNullOrWhiteSpace(_apiKey))
            {
                _apiKey = _configuration["ArcGISApiKey"];
            }

            return _apiKey;
        }
        set
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                _apiKey = value;
            }
        }
    }

    /// <summary>
    ///     Get or set the ArcGIS Application Trusted Servers.
    /// </summary>
    public List<string>? TrustedServers
    {
        get
        {
            _trustedServers ??= _configuration.GetSection("ArcGISTrustedServers").Get<List<string>>();

            return _trustedServers;
        }
        set
        {
            if (value is not null)
            {
                _trustedServers = value;
            }
        }
    }

    /// <summary>
    ///     Get or set the ArcGIS Fonts URL. This would only be used in disconnected scenarios where you want to point to a local ArcGIS Portal.
    /// </summary>
    public string? FontsUrl
    {
        get
        {
            if (string.IsNullOrWhiteSpace(_fontsUrl))
            {
                _fontsUrl = _configuration["ArcGISFontsUrl"];
            }

            return _fontsUrl;
        }
        set
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                _fontsUrl = value;
            }
        }
    }

    /// <summary>
    ///     The expiration date and time of the current token. This is used to determine when the token should be refreshed or removed. If the token is an API Key, this will be null.
    /// </summary>
    public DateTime? TokenExpirationDateTime { get; set; }

    /// <summary>
    ///     Allows the user to prevent the ApiKey from being used in the authentication process for the current View.
    ///     This value is copied from View.ExcludeApiKey, and will be reset (default to false) when a new View is created.
    ///     Part of the workaround for https://my.esri.com/#/support/bugs/bugs?bugNumber=BUG-000174423 
    /// </summary>
    public bool ExcludeApiKey { get; set; }

    /// <summary>
    ///     Handles any runtime exceptions instead of throwing. Return a boolean to indicate if the exception was handled (true) or should still throw (false).
    /// </summary>
    [Parameter]
    [JsonIgnore]
    public Func<Exception, Task<bool>>? OnExceptionHandler { get; set; }

    /// <summary>
    ///     Initializes authentication based on either an OAuth App ID or an API Key. This is called automatically by <see cref="View" /> on first render, but can also be called manually for other actions such as rest calls.
    /// </summary>
    public async Task<bool> Initialize()
    {
        if (_module is null)
        {
            IJSObjectReference coreJsModule = await GetCoreJsModule();

            _module = await coreJsModule.InvokeAsync<IJSObjectReference>("getAuthenticationManager",
                _cancellationTokenSource.Token, DotNetObjectReference.Create(this), ApiKey, AppId, PortalUrl,
                TrustedServers, FontsUrl);
        }

        // since we have to remove the ApiKey for some public WebMaps, this re-adds it for each new map view.
        if (ApiKey is not null)
        {
            string? apiKey = ExcludeApiKey ? null : ApiKey;
            await _module.InvokeVoidAsync("setApiKey", _cancellationTokenSource.Token, apiKey);
        }

        return true;
    }

    /// <summary>
    ///     Initiates an OAuth login flow
    /// </summary>
    public async Task Login()
    {
        await Initialize();
        await _module!.InvokeVoidAsync("doLogin");
    }

    /// <summary>
    ///     Logs the user out of the current session, clearing any stored tokens or keys, and reloads the page to reflect the changes.
    /// </summary>
    public async Task Logout()
    {
        if (await IsLoggedIn() != true)
        {
            return;
        }

        await _module!.InvokeVoidAsync("doLogout");
    }

    /// <summary>
    ///     Provides an implementation-agnostic way to fetch the current authentication token, whether it's an OAuth token or an API Key
    /// </summary>
    public async Task<string?> GetCurrentToken()
    {
        if (!string.IsNullOrWhiteSpace(ApiKey) && !ExcludeApiKey)
        {
            return ApiKey;
        }

        await Initialize();

        return await _module!.InvokeAsync<string?>("getToken");
    }

    /// <summary>
    ///     Tests to see if the user is logged in. True if yes, false if otherwise.
    /// </summary>
    /// <returns>
    ///     Returns a boolean value indicating whether or not the user is logged in.
    /// </returns>
    public async Task<bool> IsLoggedIn()
    {
        if (string.IsNullOrWhiteSpace(AppId))
        {
            // If no AppId is provided, we cannot check if the user is logged in using Esri's logic.
            throw new InvalidOperationException(
                "AuthenticationManager.IsLoggedIn() is for use with the ArcGISAppId and OAuth flows.");
        }

        await Initialize();

        return await _module!.InvokeAsync<bool>("isLoggedIn");
    }

    /// <summary>
    ///     Ensures that the user is logged in. If not, it will attempt to log them in.
    /// </summary>
    public async Task EnsureLoggedIn()
    {
        if (!await IsLoggedIn())
        {
            await Login();
        }
    }

    /// <summary>
    ///     Retrieves the correct copy of the geoBlazor.ts module
    /// </summary>
    public async Task<IJSObjectReference> GetCoreJsModule()
    {
        return await _jsModuleManager.GetCoreJsModule(_jsRuntime, CancellationToken.None);
    }

    /// <summary>
    ///     Registers the given OAuth 2.0 access token or ArcGIS Server token with the AuthenticationManager. The RegisterToken method is an advanced workflow for pre-registering long-term tokens for when you don't want users to sign in. See <a target="_blank" href="https://docs.geoblazor.com/pages/authentication.html#app-authentication">App Authentication</a> for more information.
    /// </summary>
    /// <param name="token">
    ///     The access token.
    /// </param>
    /// <param name="expires">
    ///     The expiration date and time of the token. This is used to determine when the token should be refreshed or removed.
    /// </param>
    /// <param name="server">
    ///     The server the token applies to. Defaults to the portal's sharing REST endpoint.
    /// </param>
    /// <param name="userId">
    ///     The user the token belongs to, if known.
    /// </param>
    public async Task RegisterToken(string token, DateTimeOffset expires, string? server = null, string? userId = null)
    {
        await Initialize();
        TokenExpirationDateTime = expires.DateTime;
        await _module!.InvokeVoidAsync("registerToken", token, expires.ToUnixTimeMilliseconds(), server, userId);
    }

    /// <summary>
    ///     Returns true if the IdentityManager is busy accessing a secure resource, for example while showing the sign-in dialog.
    /// </summary>
    public async Task<bool> IsBusy()
    {
        await Initialize();

        return await _module!.InvokeAsync<bool>("isBusy");
    }

    /// <summary>
    ///     Destroys all credentials held by the IdentityManager. Unlike <see cref="Logout" />, this does not reload the page.
    /// </summary>
    public async Task DestroyCredentials()
    {
        await Initialize();
        await _module!.InvokeVoidAsync("destroyCredentials");
    }

    /// <summary>
    ///     Returns the credential the IdentityManager holds for the given resource URL, or null if there is none.
    /// </summary>
    /// <param name="url">
    ///     The resource URL.
    /// </param>
    /// <param name="userId">
    ///     Restrict the lookup to this user.
    /// </param>
    public async Task<CredentialInfo?> FindCredential(string url, string? userId = null)
    {
        await Initialize();

        return await _module!.InvokeAsync<CredentialInfo?>("findCredential", url, userId);
    }

    /// <summary>
    ///     Checks whether the user is already signed in to the given resource, without prompting. Returns null if not.
    /// </summary>
    /// <param name="url">
    ///     The resource URL, for example <c>https://www.arcgis.com/sharing/rest</c>.
    /// </param>
    public async Task<CredentialInfo?> CheckSignInStatus(string url)
    {
        await Initialize();

        return await _module!.InvokeAsync<CredentialInfo?>("checkSignInStatus", url);
    }

    /// <summary>
    ///     Returns the server information the IdentityManager has registered for the given URL, or null if there is none.
    /// </summary>
    /// <param name="url">
    ///     A resource URL on the server.
    /// </param>
    public async Task<ServerInfoDetails?> FindServerInfo(string url)
    {
        await Initialize();

        return await _module!.InvokeAsync<ServerInfoDetails?>("findServerInfo", url);
    }

    /// <summary>
    ///     Registers server information, for example the token service URL of an ArcGIS Server that is not federated with a portal.
    /// </summary>
    /// <param name="serverInfos">
    ///     The servers to register.
    /// </param>
    public async Task RegisterServers(IReadOnlyCollection<ServerInfoDetails> serverInfos)
    {
        await Initialize();
        await _module!.InvokeVoidAsync("registerServers", serverInfos);
    }

    /// <summary>
    ///     Passes an OAuth redirect hash (the part of the URL after <c>#</c>) to the IdentityManager, for apps that handle the redirect themselves.
    /// </summary>
    /// <param name="hash">
    ///     The hash from the OAuth redirect URL.
    /// </param>
    public async Task SetOAuthResponseHash(string hash)
    {
        await Initialize();
        await _module!.InvokeVoidAsync("setOAuthResponseHash", hash);
    }

    /// <summary>
    ///     Lets an embedding page supply credentials to this app through <c>postMessage</c>.
    /// </summary>
    /// <param name="resourceUrl">
    ///     The resource the credentials are for. Defaults to the portal.
    /// </param>
    public async Task EnablePostMessageAuth(string? resourceUrl = null)
    {
        await Initialize();
        await _module!.InvokeVoidAsync("enablePostMessageAuth", resourceUrl);
    }

    /// <summary>
    ///     Turns off the <c>postMessage</c> credential exchange enabled by <see cref="EnablePostMessageAuth" />.
    /// </summary>
    public async Task DisablePostMessageAuth()
    {
        await Initialize();
        await _module!.InvokeVoidAsync("disablePostMessageAuth");
    }

    /// <summary>
    ///     Retrieves the expiration date and time of the current token. This is used to determine when the token should be refreshed or removed. If the token is an API Key, this will always return null.
    /// </summary>
    public async Task<DateTime?> GetTokenExpirationDateTime()
    {
        if (TokenExpirationDateTime is not null)
        {
            return TokenExpirationDateTime;
        }

        await Initialize();
        long? expiresInMilliseconds = await _module!.InvokeAsync<long?>("getTokenExpires");

        if (expiresInMilliseconds is not null)
        {
            TokenExpirationDateTime = DateTimeOffset.FromUnixTimeMilliseconds(expiresInMilliseconds.Value).UtcDateTime;
        }

        return TokenExpirationDateTime;
    }

    /// <summary>
    ///     Surfaces JavaScript errors to the .NET Code for debugging.
    /// </summary>
    /// <param name="error">
    ///     The original Javascript error.
    /// </param>
    /// <exception cref="JavascriptException">
    ///     Wraps the JS Error and throws a .NET Exception.
    /// </exception>
    [JSInvokable]
    public async Task OnJavascriptError(JavascriptError error)
    {
        var exception = new JavascriptException(error);

        bool handled = false;

        if (OnExceptionHandler is not null)
        {
            handled = await OnExceptionHandler(exception);
        }

        if (!handled)
        {
            throw exception;
        }
    }

    private readonly IJSRuntime _jsRuntime;
    private readonly JsModuleManager _jsModuleManager;
    private readonly IConfiguration _configuration;
    private readonly CancellationTokenSource _cancellationTokenSource = new();
    private string? _appId;
    private string? _apiKey;
    private List<string>? _trustedServers;
    private string? _portalUrl;
    private IJSObjectReference? _module;
    private string? _fontsUrl;
}