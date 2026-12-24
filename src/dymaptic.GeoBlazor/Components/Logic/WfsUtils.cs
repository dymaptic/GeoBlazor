namespace dymaptic.GeoBlazor.Components.Logic;
/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.wfsutils">GeoBlazor Docs</a>
///     Provides utility functions for the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WFSLayer.html">WFSLayer</a>.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-ogc-wfsUtils.html">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[CodeGenerationIgnore]
public class WfsUtils(IAppValidator appValidator, IJSRuntime jsRuntime, JsModuleManager jsModuleManager, AuthenticationManager authenticationManager) : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc/>
    protected override string ComponentName => nameof(WfsUtils).ToLowerFirstChar();

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.wfsutils#wfsutils.getcapabilities-method">GeoBlazor Docs</a>
    ///     Fetches the GetCapabilities document of a WFS service which contains information about the
    ///     list of layers in the service and the available operations.
    ///     param options
    ///     param options.signal An <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal">AbortSignal</a> to abort the executions of the remote method. If canceled, the promise will be rejected with an error named `AbortError`. See also <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController">AbortController</a>.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-ogc-wfsUtils.html#getCapabilities">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     The URL to the WFS endpoint.
    /// </param>
    /// <param name = "options">
    ///     - options.customParameters: A list of key-value pairs of parameters to append to the url.
    /// </param>
    /// <param name = "cancellationToken">
    ///      The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<WFSCapabilities?> GetCapabilities(string url, WfsUtilsGetCapabilitiesOptions? options = null, CancellationToken cancellationToken = default)
    {
        WFSCapabilities? capabilities = await InvokeAsync<WFSCapabilities?>(nameof(WfsUtils), nameof(GetCapabilities), QueryResultsMaxSizeLimit, cancellationToken, url, options);

        // The live ArcGIS capabilities object cannot survive the JS->.NET round-trip (it exposes a
        // readFeatureTypes() function), so downstream calls re-fetch it on the JS side using this url.
        // Populate it here so GetWFSLayerInfo has a url to work with.
        return capabilities is null ? null : capabilities with { Url = url };
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.wfsutils#wfsutils.getwfslayerinfo-method">GeoBlazor Docs</a>
    ///     Returns the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-ogc-wfsUtils.html#WFSLayerInfo">WFSLayerInfo</a> from the capabilities of the WFS service.
    ///     param name The type name to get information for. If not specified, the first layer of the service is chosen.
    ///     param options An object specifying additional options. See the object specification table below for the required properties of this object.
    ///     param options.spatialReference The desired spatial reference for the layer. By default will use the default spatial reference of the feature type.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-ogc-wfsUtils.html#getWFSLayerInfo">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "capabilities">
    ///     The capabilities of the WFS service.
    /// </param>
    /// <param name = "name">
    /// </param>
    /// <param name = "namespaceUri">
    ///     The namespace URI of the type name. If not specified, the first namespace found for the `name` is chosen.
    /// </param>
    /// <param name = "options">
    ///     - options.customParameters: A list of key-value pairs of parameters to append to the url.
    ///     - options.signal: An <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal">AbortSignal</a> to abort the executions of the remote method. If canceled, the promise will be rejected with an error named `AbortError`. See also <a target="_blank" href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController">AbortController</a>.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<WFSLayerInfo?> GetWFSLayerInfo(WFSCapabilities capabilities, string? name = null, string? namespaceUri = null, WfsUtilsGetWFSLayerInfoOptions? options = null, CancellationToken cancellationToken = default)
    {
        // capabilities are too expensive to pass back and forth, so we pass just the url
        WFSLayerInfo? layerInfo = await InvokeAsync<WFSLayerInfo?>(nameof(WfsUtils), nameof(GetWFSLayerInfo), QueryResultsMaxSizeLimit, cancellationToken, capabilities.Url, name, namespaceUri, options);
        if (layerInfo is not null)
        {
            // then we set the capabilities on the layer info result
            layerInfo.WfsCapabilities = capabilities;
        }

        return layerInfo;
    }

    /// <summary>
    ///     Converts the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-ogc-wfsUtils.html#WFSLayerInfo">WFSLayerInfo</a> to a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-WFSLayer.html">WFSLayer</a>.
    /// </summary>
    /// <param name = "wfsLayerInfo">
    ///     The layer info to convert.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<WFSLayer?> GetLayerFromLayerInfo(WFSLayerInfo wfsLayerInfo, CancellationToken cancellationToken = default)
    {
        // remove the WfsCapabilities feature types from the layer info to speed up the serialization
        WFSCapabilities? capabilities = wfsLayerInfo.WfsCapabilities;

        if (capabilities is null)
        {
            return null;
        }

        wfsLayerInfo.WfsCapabilities = capabilities with
        {
            FeatureTypes = []
        };
        WFSLayer? layer = await InvokeAsync<WFSLayer?>(nameof(WfsUtils), nameof(GetLayerFromLayerInfo), QueryResultsMaxSizeLimit, cancellationToken, wfsLayerInfo);
        // re-set the WfsCapabilities on the layer and the layer info
        wfsLayerInfo.WfsCapabilities = capabilities;
        layer?.WfsCapabilities = capabilities;

        return layer;
    }
}