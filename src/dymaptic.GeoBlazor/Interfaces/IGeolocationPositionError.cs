namespace dymaptic.GeoBlazor.Interfaces;

/// <summary>
///     The GeolocationPositionError interface represents the reason of an error occurring when using the geolocating device.
/// </summary>
public interface IGeolocationPositionError
{
    /// <summary>
    ///    Returns a value representing the error code.
    /// </summary>
    GeolocationPositionErrorCode Code { get; init; }

    /// <summary>
    ///     Returns a human-readable string describing the details of the error. Specifications note that this is primarily intended for debugging use and not to be shown directly in a user interface.
    /// </summary>
    string Message { get; init; }
}