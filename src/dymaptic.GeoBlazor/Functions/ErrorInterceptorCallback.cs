namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.errorinterceptorcallback">GeoBlazor Docs</a>
///     The error function detailing the reason why the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/request/types/#RequestInterceptor">request</a> failed.
/// </summary>
/// <param name="error">
///     No description available.
/// </param>
public delegate Task ErrorInterceptorCallback(Error error);

