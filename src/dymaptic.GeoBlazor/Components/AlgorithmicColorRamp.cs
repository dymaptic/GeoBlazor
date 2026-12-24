namespace dymaptic.GeoBlazor.Components;

public partial class AlgorithmicColorRamp : IMapComponent
{

    /// <inheritdoc />
    /// <summary>
    ///     A string value representing the color ramp type.
    /// </summary>
    public override ColorRampType Type => ColorRampType.Algorithmic;

}