namespace dymaptic.GeoBlazor.Components.Logic;
/// <summary>
///     <a target="_blank" 
///href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.popuptemplategenerator">
///         GeoBlazor
///         Docs
///     </a>
///     This object contains helper methods for generating popup templates to be set on
///     a
///     <a target="_blank" 
///href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html#popupTemplate">
///         layer
///     </a>
///     .
///     <a target="_blank" 
///href="https://developers.arcgis.com/javascript/latest/api-reference/esri-smartMapping-popup-templates.html">
///         ArcGIS
///         Maps SDK for JavaScript
///     </a>
/// </summary>
[CodeGenerationIgnore]
public class PopupTemplateGenerator(IAppValidator appValidator, IJSRuntime jsRuntime, JsModuleManager jsModuleManager, AuthenticationManager authenticationManager) : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc/>
    protected override string ComponentName => nameof(PopupTemplateGenerator).ToLowerFirstChar();

    /// <summary>
    ///     Returns one or more suggested popupTemplates for a given layer based on its renderer. This method is useful in apps where a layer's renderer can be modified by the user (or some other process) and the popup template is expected to display values related to the renderer. Popup templates will not be generated for layers with renderers that don't refer to a data value (i.e. SimpleRenderer with no visual variables).
    /// </summary>
    /// <param name = "layer">
    ///     The layer to which the suggested popup templates can be applied, or the point layer that is or will be clustered.
    /// </param>
    /// <param name = "renderer">
    ///     Specify the renderer to be used on the layer (when featureReduction is enabled for clustering) if it will be different than the renderer already set on the layer.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [CodeGenerationIgnore]
    public Task<PopupTemplateResults> GetTemplates(Layer layer, Renderer? renderer = null, CancellationToken cancellationToken = default)
    {
        return GetTemplatesImplementation(layer, renderer, cancellationToken);
    }

    /// <summary>
    ///     Returns one or more suggested default popupTemplates for a given layer's FeatureReductionCluster configuration. The cluster popup will contain information describing features in the cluster, including the number of features in the cluster and summary statistics based on fields and expressions used in the layer's renderer.
    /// </summary>
    /// <param name = "layer">
    ///     The layer to which the suggested popup templates can be applied, or the point layer that is or will be clustered.
    /// </param>
    /// <param name = "renderer">
    ///     Specify the renderer to be used on the layer (when featureReduction is enabled for clustering) if it will be different than the renderer already set on the layer.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    public Task<PopupTemplateResults> GetClusterTemplates(Layer layer, Renderer? renderer = null, CancellationToken cancellationToken = default)
    {
        return GetClusterTemplatesImplementation(layer, renderer, cancellationToken);
    }

    [SerializedMethod]
    private async Task<PopupTemplateResults> GetTemplatesImplementation(Layer layer, Renderer? renderer = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<PopupTemplateResults>(nameof(PopupTemplateGenerator), nameof(GetTemplates), QueryResultsMaxSizeLimit, cancellationToken, new { layer, renderer });
    }

    [SerializedMethod]
    private async Task<PopupTemplateResults> GetClusterTemplatesImplementation(Layer layer, Renderer? renderer = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<PopupTemplateResults>(nameof(PopupTemplateGenerator), nameof(GetClusterTemplates), QueryResultsMaxSizeLimit, cancellationToken, new { layer, renderer });
    }
}