namespace dymaptic.GeoBlazor.Interfaces;

/// <summary>
///     <a target="_blank" href="https://www.w3.org/TR/geolocation/#position_options_interface">W3 Geolocation Spec</a>
/// </summary>
[JsonConverter(typeof(MultiTypeConverter<IGeolocationPosition>))]
public interface IGeolocationPosition
{
    /// <summary>
    ///     The coordinates of the position.
    /// </summary>
    IGeolocationCoordinates Coords { get; init; }

    /// <summary>
    ///     The timestamp of when the coordinates were read.
    /// </summary>
    long Timestamp { get; init; }
}