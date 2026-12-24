namespace dymaptic.GeoBlazor.Components.Layers;

public partial class Sublayer : ILayer
{
    /// <inheritdoc />
    public string FeatureTableLayerType => nameof(Sublayer);


    /// <summary>
    ///     Returns a flattened list of sublayers
    /// </summary>
    public IReadOnlyList<Sublayer>? GetAllSublayers()
    {
        return Sublayers?
            .SelectMany(s => new[] { s }.Concat(s.GetAllSublayers() ?? []))
            .ToList();
    }

    /// <inheritdoc />
    public override async ValueTask Refresh()
    {
        if (Layer is Layer parentLayer)
        {
            if (MapRendered)
            {
                await parentLayer.UpdateLayer();
            }
        }

        await base.Refresh();
    }

    /// <summary>
    ///     Copies values when returning from ArcGIS JavaScript. For internal use only.
    /// </summary>
    public async Task UpdateFromJavaScript(Sublayer renderedSublayer)
    {
        DefinitionExpression ??= renderedSublayer.DefinitionExpression;
        FloorInfo ??= renderedSublayer.FloorInfo;
        SublayerId ??= renderedSublayer.SublayerId;
        LabelsVisible ??= renderedSublayer.LabelsVisible;
        LegendEnabled ??= renderedSublayer.LegendEnabled;
        ListMode ??= renderedSublayer.ListMode;
        MaxScale ??= renderedSublayer.MaxScale;
        MinScale ??= renderedSublayer.MinScale;
        Opacity ??= renderedSublayer.Opacity;
        PopupEnabled ??= renderedSublayer.PopupEnabled;
        Title ??= renderedSublayer.Title;
        Visible ??= renderedSublayer.Visible;
        PopupTemplate ??= renderedSublayer.PopupTemplate;
        Renderer ??= renderedSublayer.Renderer;
        Source ??= renderedSublayer.Source;
        Capabilities ??= renderedSublayer.Capabilities;
        Fields ??= renderedSublayer.Fields;
        FieldsIndex ??= renderedSublayer.FieldsIndex;
        FullExtent ??= renderedSublayer.FullExtent;
        ObjectIdField ??= renderedSublayer.ObjectIdField;
        SourceJSON ??= renderedSublayer.SourceJSON;
        TypeIdField ??= renderedSublayer.TypeIdField;
        Types ??= renderedSublayer.Types;
        Url ??= renderedSublayer.Url;

        if (renderedSublayer.Sublayers is null)
        {
            return;
        }

        foreach (Sublayer childSublayer in renderedSublayer.Sublayers)
        {
            Sublayer? matchingLayer = Sublayers?.FirstOrDefault(l => l.Id == childSublayer.Id);

            if (matchingLayer is not null)
            {
                await matchingLayer.UpdateFromJavaScript(childSublayer);
            }
            else
            {
                Sublayers ??= [];
                Sublayers = [.. Sublayers, childSublayer];
            }
        }
    }

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {

            case LabelClass label:
                LabelingInfo ??= [];
                LabelingInfo = [.. LabelingInfo, label];

                break;

            case Sublayer sublayer:
                Sublayers ??= [];
                Sublayers = [.. Sublayers, sublayer];

                break;
            case DynamicLayer dynamicLayer:
                Source = dynamicLayer;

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

            case LabelClass label:
                LabelingInfo = LabelingInfo?.Except([label]).ToList();

                break;

            case DynamicLayer:
                Source = null;

                break;
            case Sublayer sublayer:
                Sublayers = Sublayers?.Except([sublayer]).ToList();

                break;

            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }
}