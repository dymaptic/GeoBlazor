namespace dymaptic.GeoBlazor.Components.Logic;
/// <summary>
///     <a target="_blank" 
///href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.piechartgenerator">
///         GeoBlazor
///         Docs
///     </a>
///     This object contains a helper method for generating a pie chart for every feature.
///     <a target="_blank" 
///href="https://developers.arcgis.com/javascript/latest/api-reference/esri-smartMapping-renderers-pieChart.html">
///         ArcGIS
///         Maps SDK for JavaScript
///     </a>
/// </summary>
[CodeGenerationIgnore]
public class PieChartGenerator(IAppValidator appValidator, IJSRuntime jsRuntime, JsModuleManager jsModuleManager, AuthenticationManager authenticationManager) : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc/>
    protected override string ComponentName => nameof(PieChartGenerator).ToLowerFirstChar();

    /// <summary>
    ///     Generates a PieChartRenderer based on a set of numeric fields.
    /// </summary>
    /// <param name = "layer">
    ///     The layer for which the visualization is generated.
    /// </param>
    /// <param name = "attributes">
    ///     A set of complementary numeric fields/expressions used to create the charts. For example, if creating an election map, you would indicate the name of each field representing the candidate or political party where their total counts are stored.
    /// </param>
    /// <param name = "shape">
    ///     Default Value: "pie"
    ///     Determines whether to create a pie chart or a donut chart.
    /// </param>
    /// <param name = "includeSizeVariable">
    ///     Indicates whether to include data-driven size in the final renderer. If true, features will be assigned a sized based on the sum of all values in the attributes param. Features with small total counts will be sized with small charts and features with large total counts will be sized with large charts. Enabling this option is good for visualizing how influential a particular feature is compared to the dataset as a whole. It removes bias introduced by features with large geographic areas, but relatively small data values.
    /// </param>
    /// <param name = "outlineOptimizationEnabled">
    ///     Default Value: false
    ///     Only for polygon layers. Indicates whether the polygon's background fill symbol outline width should vary based on view scale.
    /// </param>
    /// <param name = "sizeOptimizationEnabled">
    ///     Default Value: false
    ///     Indicates whether chart sizes should vary based on view scale.
    /// </param>
    /// <param name = "filter">
    ///     When defined, only features included in the filter are considered in the attribute and spatial statistics calculations when determining the final renderer. This is useful when a lot of variation exists in the data that could result in undesired data ranges. A common use case would be to set a filter that only includes features in the current extent of the view where the data is most likely to be viewed. Currently, only geometry filters with an intersects spatial relationship are supported. All other filter types (including where) are ignored.
    /// </param>
    /// <param name = "legendOptions">
    ///     Provides options for modifying Legend properties describing the visualization.
    /// </param>
    /// <param name = "pieChartScheme">
    ///     In authoring apps, the user may select a pre-defined color scheme. Pass the scheme object to this property to avoid getting one based on the background of the view.
    /// </param>
    /// <param name = "forBinning">
    ///     Indicates whether the generated renderer is for a binning visualization. If true, then the input field(s) in this method should refer to aggregate fields defined in the featureReduction property of the layer.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [CodeGenerationIgnore]
    public Task<PieChartRendererResult> CreateRenderer(Layer layer, IReadOnlyCollection<PieChartCreateRendererParamsAttributes> attributes, PieChartShape? shape = null, bool? includeSizeVariable = null, bool? outlineOptimizationEnabled = null, bool? sizeOptimizationEnabled = null, FeatureFilter? filter = null, PieChartCreateRendererParamsLegendOptions? legendOptions = null, PieChartScheme? pieChartScheme = null, bool? forBinning = null, CancellationToken cancellationToken = default)
    {
        return CreateRendererInternal(layer, attributes, shape, includeSizeVariable, outlineOptimizationEnabled, sizeOptimizationEnabled, filter, legendOptions, pieChartScheme, forBinning, cancellationToken);
    }

    /// <summary>
    ///     Generates a PieChartRenderer to use for a FeatureReductionCluster visualization based off an input layer's UniqueValueRenderer or ClassBreaksRenderer. This method also generates aggregate fields that must be provided to the FeatureReductionCluster object to properly render.
    /// </summary>
    /// <param name = "layer">
    ///     The layer for which the visualization is generated. To use the output cluster renderer, you must first enable clustering on the layer.
    /// </param>
    /// <param name = "shape">
    ///     Default Value: "pie"
    ///     Determines whether to create a pie chart or a donut chart.
    /// </param>
    /// <param name = "defaultSymbolEnabled">
    ///     Default Value: true
    ///     Includes the defaultSymbol defined in the input layer's renderer in the output pie chart renderer.
    /// </param>
    /// <param name = "legendOptions">
    ///     Provides options for modifying Legend properties describing the visualization.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [CodeGenerationIgnore]
    public Task<PieChartClusterRendererResult> CreateRendererForClustering(Layer layer, PieChartShape? shape = null, bool? defaultSymbolEnabled = null, PieChartCreateRendererParamsLegendOptions? legendOptions = null, CancellationToken cancellationToken = default)
    {
        return CreateRendererForClusteringInternal(layer, shape, defaultSymbolEnabled, legendOptions, cancellationToken);
    }

    [SerializedMethod]
    private async Task<PieChartRendererResult> CreateRendererInternal(Layer layer, IReadOnlyCollection<PieChartCreateRendererParamsAttributes> attributes, PieChartShape? shape, bool? includeSizeVariable, bool? outlineOptimizationEnabled, bool? sizeOptimizationEnabled, FeatureFilter? filter, PieChartCreateRendererParamsLegendOptions? legendOptions, PieChartScheme? pieChartScheme, bool? forBinning, CancellationToken cancellationToken = default)
    {
        await Initialize(cancellationToken);
        AbortManager abortManager = AbortManager is null || AbortManager.Disposed
            ? new AbortManager(Component!)
            : AbortManager;
        AbortManager = abortManager;

        IJSObjectReference signal = await abortManager.CreateAbortSignal(cancellationToken);
        try
        {
            return await InvokeAsync<PieChartRendererResult>(nameof(PieChartGenerator), nameof(CreateRenderer),
                QueryResultsMaxSizeLimit, cancellationToken,
                new { layer, viewId = layer.ViewId, attributes, shape, includeSizeVariable, outlineOptimizationEnabled, sizeOptimizationEnabled, filter, legendOptions, pieChartScheme, forBinning, signal },
                signal);
        }
        finally
        {
            await abortManager.DisposeAbortController(cancellationToken);
        }
    }

    [SerializedMethod]
    private async Task<PieChartClusterRendererResult> CreateRendererForClusteringInternal(Layer layer, PieChartShape? shape = null, bool? defaultSymbolEnabled = null, PieChartCreateRendererParamsLegendOptions? legendOptions = null, CancellationToken cancellationToken = default)
    {
        await Initialize(cancellationToken);
        AbortManager abortManager = AbortManager is null || AbortManager.Disposed
            ? new AbortManager(Component!)
            : AbortManager;
        AbortManager = abortManager;

        IJSObjectReference signal = await abortManager.CreateAbortSignal(cancellationToken);
        try
        {
            return await InvokeAsync<PieChartClusterRendererResult>(nameof(PieChartGenerator),
                nameof(CreateRendererForClustering), QueryResultsMaxSizeLimit, cancellationToken,
                new { layer, viewId = layer.ViewId, shape, defaultSymbolEnabled, legendOptions, signal }, signal);
        }
        finally
        {
            await abortManager.DisposeAbortController(cancellationToken);
        }
    }
}