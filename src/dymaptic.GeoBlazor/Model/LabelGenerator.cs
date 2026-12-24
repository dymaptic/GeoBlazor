namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Helper class for generating default labels to be set on a layer's binning or cluster configuration.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-smartMapping-labels-bins.html">Bins: ArcGIS Maps SDK for JavaScript</a>
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-smartMapping-labels-clusters.html">Clusters: ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[CodeGenerationIgnore]
public class LabelGenerator(
    IAppValidator appValidator,
    IJSRuntime jsRuntime,
    JsModuleManager jsModuleManager,
    AuthenticationManager authenticationManager)
    : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc />
    protected override string ComponentName => nameof(LabelGenerator).ToLowerFirstChar();

    /// <summary>
    ///     Generates default labelingInfo schemes to be set on a FeatureLayer's featureReduction configuration. Returns one or more suggested LabelClasses for a given layer based on its renderer. It also returns a suggested clusterMinSize to ensure labels fit inside clusters.
    ///     If a renderer has a non-scale dependent SizeVariable, then the average value of the field or expression used to determine the cluster size will be suggested as the default label value. In all other scenarios, the suggested label will display the cluster count in the center of the label.
    /// </summary>
    /// <param name="layer">
    ///     The point layer that has or will have clustering enabled.
    /// </param>
    /// <param name="field">
    ///     The name of the AggregateField to use in the primary label scheme. If not specified, then the label will be based on the data used to vary cluster size.
    /// </param>
    /// <param name="renderer">
    ///     The renderer to set on the input layer when clustering is enabled. Specify this parameter if the layer's renderer does not match the renderer that will be used when clustering is enabled. This cannot be a HeatmapRenderer.
    /// </param>
    /// <param name="cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    public Task<LabelSchemes> GetClusterLabelSchemes(Layer layer, string? field = null,
        Renderer? renderer = null, CancellationToken cancellationToken = default)
    {
        return GetClusterLabelSchemesInternal(layer.Id, layer.ViewId, field, renderer, cancellationToken);
    }

    /// <summary>
    ///     Generates default labelingInfo schemes to be set on a FeatureLayer's featureReduction property. Returns one or more suggested LabelClasses for FeatureReductionBinning based on its renderer.
    /// </summary>
    /// <param name="layer">
    ///     The view where the input layer will be rendered.
    /// </param>
    /// <param name="field">
    ///     The name of the AggregateField to use in the primary label scheme. If not specified, then the label will be based on the aggregate count field.
    /// </param>
    /// <param name="renderer">
    ///     The renderer to set on layer.featureReduction.renderer when binning is enabled.
    /// </param>
    /// <param name="cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    public Task<LabelSchemes> GetBinLabelSchemes(Layer layer, string? field = null, Renderer? renderer = null,
        CancellationToken cancellationToken = default)
    {
        return GetBinLabelSchemesInternal(layer.Id, layer.ViewId, field, renderer, cancellationToken);
    }

    [SerializedMethod]
    private async Task<LabelSchemes> GetClusterLabelSchemesInternal(Guid layerId, Guid? viewId, string? field = null,
        Renderer? renderer = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<LabelSchemes>(nameof(LabelGenerator), nameof(GetClusterLabelSchemes),
            QueryResultsMaxSizeLimit, cancellationToken, layerId, viewId, field, renderer);
    }

    [SerializedMethod]
    private async Task<LabelSchemes> GetBinLabelSchemesInternal(Guid layerId, Guid? viewId,
        string? field = null, Renderer? renderer = null,
        CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<LabelSchemes>(nameof(LabelGenerator), nameof(GetBinLabelSchemes),
            QueryResultsMaxSizeLimit, cancellationToken, layerId, viewId, field, renderer);
    }
}