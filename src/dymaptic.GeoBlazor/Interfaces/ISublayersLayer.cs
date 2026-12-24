namespace dymaptic.GeoBlazor.Interfaces;

public partial interface ISublayersLayer
{
    /// <summary>
    ///     The sublayers of this layer
    /// </summary>
    IReadOnlyList<Sublayer>? Sublayers { get; }
}