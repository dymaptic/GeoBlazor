namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getallheaders">GeoBlazor Docs</a>
///     A function to retrieve all headers sent from the server.
///     CORS only allows a few response headers to be read by default, see: <a target="_blank" href="https://developer.mozilla.org/docs/Web/HTTP/Reference/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a>.
///     <para>returns An array of all headers returned from the server. Each header is an array containing the header name and its corresponding value.
///     since 5.0</para>
///     <para>example</para>
/// </summary>
public delegate Task<Dictionary<string, string?>> GetAllHeaders();

