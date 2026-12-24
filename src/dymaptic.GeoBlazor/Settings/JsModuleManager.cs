namespace dymaptic.GeoBlazor.Settings;

/// <summary>
///     Static class for managing the JavaScript modules used by GeoBlazor.
/// </summary>
public class JsModuleManager
{
    /// <summary>
    ///     The URL of the main GeoBlazor JavaScript module, including the cache-busting version query.
    /// </summary>
    internal static string CoreModuleUrl => $"./_content/dymaptic.GeoBlazor/js/geoBlazor.js?v={_version}";

    /// <summary>
    ///     Retrieves the main entry point for the GeoBlazor JavaScript module.
    /// </summary>
    public async ValueTask<IJSObjectReference> GetCoreJsModule(IJSRuntime jsRuntime,
        CancellationToken cancellationToken)
    {
        if (_coreModule is null)
        {
            _coreModule = await jsRuntime
                .InvokeAsync<IJSObjectReference>("import", cancellationToken, CoreModuleUrl);

            BlazorEnvironment.Initialize(jsRuntime);
        }

        return _coreModule;
    }

    /// <summary>
    ///     Retrieves or creates a JavaScript wrapper for a logic component.
    /// </summary>
    /// <param name="jsRuntime">The JS runtime to use for module loading.</param>
    /// <param name="moduleName">The name of the logic component (e.g., "geometryEngine").</param>
    /// <param name="cancellationToken">A cancellation token.</param>
    /// <returns>A JavaScript object reference to the component wrapper.</returns>
    public async ValueTask<IJSObjectReference> GetLogicComponent(IJSRuntime jsRuntime, string moduleName,
        CancellationToken cancellationToken)
    {
        IJSObjectReference coreModule = await GetCoreJsModule(jsRuntime, cancellationToken);

        string modulePath = $"./_content/dymaptic.GeoBlazor/js/{moduleName}.js?v={_version}";

        IJSObjectReference module =
            await jsRuntime.InvokeAsync<IJSObjectReference>("import", cancellationToken, modulePath);

        // load the default export class from the module
        return await coreModule.InvokeAsync<IJSObjectReference>("getDefaultClassInstanceFromModule",
            cancellationToken, module);
    }

    private static readonly string _version = Assembly.GetAssembly(typeof(JsModuleManager))!
        .GetCustomAttribute<AssemblyInformationalVersionAttribute>()!
        .InformationalVersion;

    private IJSObjectReference? _coreModule;
}
