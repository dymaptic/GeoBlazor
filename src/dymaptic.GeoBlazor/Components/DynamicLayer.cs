namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(DynamicLayerConverter))]
public abstract partial class DynamicLayer : MapComponent
{
    /// <summary>
    ///     The type of dynamic layer
    /// </summary>
    public abstract string Type { get; }
}