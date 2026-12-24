namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.afterinterceptorcallback">GeoBlazor Docs</a>
///     Makes changes to the response after the request is sent, but before it's returned to the caller.
/// </summary>
/// <param name="response">
///     No description available.
/// </param>
public delegate Task AfterInterceptorCallback(AfterInterceptorCallbackResponse response);

