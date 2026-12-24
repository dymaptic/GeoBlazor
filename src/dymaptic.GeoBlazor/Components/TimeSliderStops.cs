namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(TimeSliderStopsConverter))]
public abstract partial class TimeSliderStops : MapComponent
{
    /// <summary>
    /// A non-ESRI property to determine the type of stops to help with the serialization.
    /// </summary>
    public abstract TimeSliderStopsType Type { get; }
}