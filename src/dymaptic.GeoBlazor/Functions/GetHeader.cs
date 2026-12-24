namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getheader">GeoBlazor Docs</a>
///     A function to retrieve headers sent from the server.
///     CORS only allows a few response headers to be read by default, see: <a target="_blank" href="https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a>.
/// </summary>
/// <param name="headerName">
///     No description available.
/// </param>
public delegate Task<string> GetHeader(string headerName);

