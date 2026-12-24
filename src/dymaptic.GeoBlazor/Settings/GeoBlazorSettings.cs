namespace dymaptic.GeoBlazor.Settings;

/// <summary>
///     Configuration Settings Object, can be populated from JSON (e.g., appsettings.json) or environment variables.
/// </summary>
public class GeoBlazorSettings
{
    /// <summary>
    ///     The GeoBlazor Core Registration Key, generated on the licensing server.
    /// </summary>
    public string? RegistrationKey { get; set; }

    /// <summary>
    ///     A license key generated on the licensing server before registration keys were introduced. Still accepted.
    /// </summary>
    public string? LicenseKey { get; set; }

    /// <summary>
    ///     The largest JavaScript data stream payload, in bytes, GeoBlazor reads in one call when the call does not
    ///     name its own limit. Leave unset to keep <see cref="JsSyncManager.DefaultMaxPayloadSize" />. Raising it
    ///     above that default allows larger map responses at the cost of larger heap allocations; a value that is
    ///     not positive is rejected at registration.
    /// </summary>
    public long? MaxPayloadSize { get; set; }

    /// <summary>
    ///     Blazor Server only: the largest JavaScript method return, in bytes as sent over SignalR, that arrives in
    ///     the call's own message instead of a stream. Leave unset for the 16 KB default, which stays under SignalR's
    ///     default 32 KB <c>MaximumReceiveMessageSize</c>. An app that lowered that limit sets this below its limit,
    ///     or to 0 to stream every return. WebAssembly and MAUI Hybrid ignore this setting. A negative value is
    ///     rejected at registration.
    /// </summary>
    public long? ServerTextReturnThreshold { get; set; }
}