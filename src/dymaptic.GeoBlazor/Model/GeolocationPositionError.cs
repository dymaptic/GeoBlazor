namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     The GeolocationPositionError interface represents the reason of an error occurring when using the geolocating device.
/// </summary>
/// <param name="Code">
///     Returns a value representing the error code.
/// </param>
/// <param name="Message">
///     Returns a human-readable string describing the details of the error. Specifications note that this is primarily intended for debugging use and not to be shown directly in a user interface.
/// </param>
public record GeolocationPositionError(
    GeolocationPositionErrorCode Code,
    string Message) : IGeolocationPositionError;