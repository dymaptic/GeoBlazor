using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Settings;
using Microsoft.Extensions.Configuration;
using Microsoft.JSInterop;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the IdentityManager pass-through members of <see cref="AuthenticationManager" />. The
///     JavaScript side is replaced by a recording stub, so these tests pin the contract
///     between the C# members and the exported functions of <c>authenticationManager.ts</c>.
/// </summary>
[TestClass]
public sealed class AuthenticationManagerIdentityTests
{
    [TestMethod]
    public async Task IsBusyCallsJsAndReturnsResult()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();
        module.Results["isBusy"] = true;

        bool result = await manager.IsBusy();

        Assert.IsTrue(result);
        Assert.AreEqual("isBusy", module.Calls.Last().Identifier);
    }

    [TestMethod]
    public async Task DestroyCredentialsCallsJsWithoutReloadingThePage()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();

        await manager.DestroyCredentials();

        Assert.AreEqual("destroyCredentials", module.Calls.Last().Identifier);
    }

    [TestMethod]
    public async Task FindCredentialPassesUrlAndUserId()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();
        module.Results["findCredential"] = new CredentialInfo("tok", "https://www.arcgis.com/sharing/rest", "jane",
            1_900_000_000_000, true);

        CredentialInfo? info = await manager.FindCredential("https://www.arcgis.com/sharing/rest", "jane");

        Assert.IsNotNull(info);
        Assert.AreEqual("tok", info.Token);
        Assert.AreEqual(DateTimeOffset.FromUnixTimeMilliseconds(1_900_000_000_000).UtcDateTime,
            info.ExpirationDateTime);
        CollectionAssert.AreEqual(new object?[] { "https://www.arcgis.com/sharing/rest", "jane" },
            module.Calls.Last().Args);
    }

    [TestMethod]
    public async Task FindCredentialReturnsNullWhenJsFindsNone()
    {
        (AuthenticationManager manager, _) = CreateManager();

        CredentialInfo? info = await manager.FindCredential("https://nowhere.example/rest");

        Assert.IsNull(info);
    }

    [TestMethod]
    public async Task FindServerInfoReturnsServerDetails()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();
        module.Results["findServerInfo"] = new ServerInfoDetails("https://s.example/arcgis/rest",
            "https://s.example/arcgis/tokens/generateToken", null, 60, false, true);

        ServerInfoDetails? info = await manager.FindServerInfo("https://s.example/arcgis/rest/services");

        Assert.IsNotNull(info);
        Assert.AreEqual("https://s.example/arcgis/tokens/generateToken", info.TokenServiceUrl);
        Assert.IsTrue(info.HasServer);
    }

    [TestMethod]
    public async Task RegisterServersSendsEachServer()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();
        ServerInfoDetails[] servers =
        [
            new("https://a.example/rest", "https://a.example/tokens", null, null, false, true)
        ];

        await manager.RegisterServers(servers);

        Assert.AreEqual("registerServers", module.Calls.Last().Identifier);
        Assert.AreSame(servers, module.Calls.Last().Args![0]);
    }

    [TestMethod]
    public async Task SetOAuthResponseHashForwardsHash()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();

        await manager.SetOAuthResponseHash("#access_token=abc");

        Assert.AreEqual("setOAuthResponseHash", module.Calls.Last().Identifier);
        Assert.AreEqual("#access_token=abc", module.Calls.Last().Args![0]);
    }

    [TestMethod]
    public async Task PostMessageAuthCanBeEnabledAndDisabled()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();

        await manager.EnablePostMessageAuth("https://www.arcgis.com/sharing/rest");
        Assert.AreEqual("enablePostMessageAuth", module.Calls.Last().Identifier);
        Assert.AreEqual("https://www.arcgis.com/sharing/rest", module.Calls.Last().Args![0]);

        await manager.DisablePostMessageAuth();
        Assert.AreEqual("disablePostMessageAuth", module.Calls.Last().Identifier);
    }

    [TestMethod]
    public async Task CheckSignInStatusReturnsCredentialInfo()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();
        module.Results["checkSignInStatus"] = new CredentialInfo("tok2", "https://s", null, null, true);

        CredentialInfo? info = await manager.CheckSignInStatus("https://s/rest");

        Assert.AreEqual("tok2", info!.Token);
        Assert.IsNull(info.ExpirationDateTime);
    }

    [TestMethod]
    public async Task RegisterTokenWithServerSendsServerAndUserId()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();
        var expires = new DateTimeOffset(2030, 1, 1, 0, 0, 0, TimeSpan.Zero);

        await manager.RegisterToken("tok", expires, "https://s.example/arcgis/rest", "jane");

        Call call = module.Calls.Last();
        Assert.AreEqual("registerToken", call.Identifier);
        CollectionAssert.AreEqual(
            new object?[] { "tok", expires.ToUnixTimeMilliseconds(), "https://s.example/arcgis/rest", "jane" },
            call.Args);
    }

    [TestMethod]
    public async Task RegisterTokenWithoutServerKeepsLegacyBehavior()
    {
        (AuthenticationManager manager, RecordingModule module) = CreateManager();
        var expires = new DateTimeOffset(2030, 1, 1, 0, 0, 0, TimeSpan.Zero);

        await manager.RegisterToken("tok", expires);

        CollectionAssert.AreEqual(new object?[] { "tok", expires.ToUnixTimeMilliseconds(), null, null },
            module.Calls.Last().Args);
    }

    private static (AuthenticationManager, RecordingModule) CreateManager()
    {
        var module = new RecordingModule();
        var runtime = new StubRuntime(module);
        IConfiguration config = new ConfigurationBuilder().Build();

        var manager = new AuthenticationManager(runtime, new JsModuleManager(), config)
        {
            AppId = "app",
            PortalUrl = "https://www.arcgis.com"
        };

        return (manager, module);
    }

    private record Call(string Identifier, object?[]? Args);

    private sealed class RecordingModule : IJSObjectReference
    {
        public List<Call> Calls { get; } = [];
        public Dictionary<string, object?> Results { get; } = new();

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            InvokeAsync<TValue>(identifier, CancellationToken.None, args);

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args)
        {
            Calls.Add(new Call(identifier, args));

            if (identifier == "getAuthenticationManager")
            {
                return ValueTask.FromResult((TValue)(object)this);
            }

            return Results.TryGetValue(identifier, out object? result)
                ? ValueTask.FromResult((TValue)result!)
                : ValueTask.FromResult(default(TValue)!);
        }

        public ValueTask DisposeAsync() => ValueTask.CompletedTask;
    }

    private sealed class StubRuntime(RecordingModule module) : IJSRuntime
    {
        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args) =>
            ValueTask.FromResult((TValue)(object)module);

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
            object?[]? args) => ValueTask.FromResult((TValue)(object)module);
    }
}
