namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     A snapshot of an ArcGIS <c>Credential</c> held by the IdentityManager, as returned by
///     <see cref="AuthenticationManager.FindCredential" /> and <see cref="AuthenticationManager.CheckSignInStatus" />.
/// </summary>
/// <param name="Token">
///     The token for the credential.
/// </param>
/// <param name="Server">
///     The server the token is valid for.
/// </param>
/// <param name="UserId">
///     The signed-in user, if known.
/// </param>
/// <param name="Expires">
///     Expiration as Unix milliseconds, as reported by the JavaScript API.
/// </param>
/// <param name="Ssl">
///     Whether the token requires HTTPS.
/// </param>
public record CredentialInfo(string Token, string Server, string? UserId, long? Expires, bool Ssl)
{
    /// <summary>
    ///     <see cref="Expires" /> as a UTC date and time, or null if the credential does not expire.
    /// </summary>
    public DateTime? ExpirationDateTime => Expires is null
        ? null
        : DateTimeOffset.FromUnixTimeMilliseconds(Expires.Value).UtcDateTime;
}
