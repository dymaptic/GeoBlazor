namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     The error code returned in the arcgisError event on the LocateWidget Widget, which indicates the reason why the geolocation acquisition failed. Possible values are:
/// </summary>
[CodeGenerationIgnore]
public enum GeolocationPositionErrorCode
{
    /// <summary>
    /// The acquisition of the geolocation information failed because the page didn't have the permission to do it.
    /// </summary>
    PermissionDenied = 1,

    /// <summary>
    /// The acquisition of the geolocation failed because at least one internal source of position returned an internal error. This can happen when, for example, the GPS is not working properly.
    /// </summary>
    PositionUnavailable = 2,

    /// <summary>
    /// The time allowed to acquire the geolocation was reached before the information was obtained.
    /// </summary>
    Timeout = 3
}