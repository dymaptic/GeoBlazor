

namespace dymaptic.GeoBlazor.Components.Renderers;

public partial class PieChartRenderer
{
    /// <inheritdoc />
    public override RendererType Type => RendererType.PieChart;



    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case AttributeColorInfo colorInfo:
                Attributes ??= [];
                Attributes = [.. Attributes, colorInfo];

                break;
            case SimpleFillSymbol fillSymbol:
                if (!fillSymbol.Equals(BackgroundFillSymbol))
                {
                    BackgroundFillSymbol = fillSymbol;
                }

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
            case AttributeColorInfo colorInfo:
                Attributes = Attributes?.Except([colorInfo]).ToList();

                break;

            case SimpleFillSymbol fillSymbol:
                if (fillSymbol.Equals(BackgroundFillSymbol))
                {
                    BackgroundFillSymbol = null;
                }

                break;

            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

}