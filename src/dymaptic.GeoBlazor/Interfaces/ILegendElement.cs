namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<ILegendElement>))]
public partial interface ILegendElement
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///      The type of legend element.
    /// </summary>
    public LegendElementType LegendElementType { get; }
}