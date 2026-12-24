namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(ColorRampConverter))]
public abstract partial class ColorRamp
{
    /// <summary>
    ///     A string value representing the color ramp type. Possible Values:"algorithmic"|"multipart"
    /// </summary>
    public abstract ColorRampType Type { get; }
}