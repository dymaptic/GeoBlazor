namespace dymaptic.GeoBlazor.Components;

public partial class ColorVariable
{


    /// <inheritdoc />
    public override VisualVariableType Type => VisualVariableType.Color;



    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case ColorStop stop:
                Stops ??= [];
                Stops = [.. Stops, stop];

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case ColorStop stop:
                Stops = Stops?.Except([stop]).ToList();

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

}