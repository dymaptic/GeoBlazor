namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     The token-related settings the ArcGIS IdentityManager keeps for a server, used by
///     <see cref="AuthenticationManager.FindServerInfo" /> and <see cref="AuthenticationManager.RegisterServers" />.
///     Mirrors the JavaScript <c>ServerInfo</c> class.
/// </summary>
/// <param name="Server">
///     The server URL.
/// </param>
/// <param name="TokenServiceUrl">
///     The URL of the token service used to generate tokens for this server.
/// </param>
/// <param name="AdminTokenServiceUrl">
///     The URL of the admin token service.
/// </param>
/// <param name="ShortLivedTokenValidity">
///     Validity of short-lived tokens, in minutes.
/// </param>
/// <param name="HasPortal">
///     True if the server is an ArcGIS Portal.
/// </param>
/// <param name="HasServer">
///     True if the server is an ArcGIS Server.
/// </param>
public record ServerInfoDetails(string Server, string? TokenServiceUrl, string? AdminTokenServiceUrl,
    double? ShortLivedTokenValidity, bool HasPortal, bool HasServer);
