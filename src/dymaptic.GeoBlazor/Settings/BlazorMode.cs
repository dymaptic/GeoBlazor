namespace dymaptic.GeoBlazor.Settings;

/// <summary>
///     Provides information about the current Blazor hosting environment (Server, WebAssembly, or Hybrid)
///     that GeoBlazor is running in.
/// </summary>
public static class BlazorEnvironment
{
    /// <summary>
    ///     Detects and caches the current Blazor hosting mode from the provided <see cref="IJSRuntime" />.
    ///     Runs only once; subsequent calls are no-ops.
    /// </summary>
    /// <param name="jsRuntime">
    ///     The active <see cref="IJSRuntime" />, whose concrete type is inspected to determine the hosting mode.
    /// </param>
    public static void Initialize(IJSRuntime jsRuntime)
    {
        if (_initialized) return;
        _initialized = true;
        string runtimeName = jsRuntime.GetType().Name;
        IsServer = runtimeName.Contains("Remote");
        IsHybrid = runtimeName.Contains("WebView");
        Mode = IsServer
            ? BlazorMode.Server
            : IsWebAssembly
                ? BlazorMode.WebAssembly
                : BlazorMode.Hybrid;
    }

    /// <summary>
    ///     The detected Blazor hosting mode (Server, WebAssembly, or Hybrid) for the current application.
    /// </summary>
    public static BlazorMode Mode { get; private set; }

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor Server mode
    /// </summary>
    public static bool IsServer { get; private set; }

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor WebAssembly (client) mode
    /// </summary>
    public static bool IsWebAssembly => OperatingSystem.IsBrowser();

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor Hybrid (MAUI, WPF, etc.) mode
    /// </summary>
    public static bool IsHybrid { get; private set; }

    private static bool _initialized;
}