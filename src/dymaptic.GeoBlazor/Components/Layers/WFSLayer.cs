namespace dymaptic.GeoBlazor.Components.Layers;

public partial class WFSLayer
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public override LayerType Type => LayerType.WFS;

    /// <inheritdoc />
    public string FeatureTableLayerType => Type.ToString();

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Layers.WFSLayer.html#wfslayerwfscapabilities-property">GeoBlazor Docs</a>
    ///     WFS service information about the available layers and operations.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WFSLayer.html#wfsCapabilities">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonInclude]
    [CodeGenerationIgnore]
    public WFSCapabilities? WfsCapabilities { get; protected internal set; }

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case IFeatureReduction reduction:
                if (!reduction.Equals(FeatureReduction))
                {
                    FeatureReduction = reduction;
                    if (MapRendered)
                    {
                        await UpdateLayer();
                    }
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
            case IFeatureReduction _:
                FeatureReduction = null;



                break;

            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override void ValidateRequiredChildren()
    {
        base.ValidateRequiredChildren();
        FeatureReduction?.ValidateRequiredChildren();
    }
}