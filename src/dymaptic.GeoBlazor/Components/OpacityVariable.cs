namespace dymaptic.GeoBlazor.Components;

public partial class OpacityVariable
{


    /// <inheritdoc />
    public override VisualVariableType Type => VisualVariableType.Opacity;



    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case OpacityStop stop:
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
            case OpacityStop stop:
                Stops = Stops?.Except([stop]).ToList();

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

}