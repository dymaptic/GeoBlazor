namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.loginterceptor">GeoBlazor Docs</a>
///     A custom log interceptor function.
///     <para><b>Warning</b></para>
///     <para>In 5.x, the <c>module</c> parameter uses <c>esri.</c>-style module identifiers (for example <c>esri.layers.FeatureLayer</c>) even when using the ESM build.</para>
///     <para>In 6.0, this will change to <c>@arcgis/core/</c>-style module identifiers (for example <c>@arcgis/core/layers/FeatureLayer</c>).</para>
/// </summary>
/// <param name="level">
///     No description available.
/// </param>
/// <param name="module">
///     No description available.
/// </param>
public delegate Task<bool> LogInterceptor(LogInterceptorLevel level,
    string module);

