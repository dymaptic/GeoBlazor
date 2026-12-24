namespace dymaptic.GeoBlazor.Components.Logic;
/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice">GeoBlazor Docs</a>
///     Executes different types of query operations on a layer.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html">ArcGIS Maps SDK for JavaScript</a>
/// </summary>
[CodeGenerationIgnore]
public class QueryService(IAppValidator appValidator, IJSRuntime jsRuntime, JsModuleManager jsModuleManager, AuthenticationManager authenticationManager) : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc/>
    protected override string ComponentName => nameof(QueryService).ToLowerFirstChar();

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executeattachmentquery-method">GeoBlazor Docs</a>
    ///     Query information about attachments associated with features from a
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-FeatureLayer.html">feature layer</a> specified in the url parameter.
    ///     param attachmentQuery Specifies the attachment parameters for query.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeAttachmentQuery">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "attachmentQuery">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<AttachmentsQueryResult?> ExecuteAttachmentQuery(string url, AttachmentQuery attachmentQuery, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<AttachmentsQueryResult?>(nameof(QueryService), nameof(ExecuteAttachmentQuery), QueryResultsMaxSizeLimit, cancellationToken, url, attachmentQuery, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executeforcount-method">GeoBlazor Docs</a>
    ///     Gets a count of the number of features that satisfy the input query.
    ///     param query Specifies the attributes and spatial filter of the query.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeForCount">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "query">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<int?> ExecuteForCount(string url, Query query, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<int?>(nameof(QueryService), nameof(ExecuteForCount), QueryResultsMaxSizeLimit, cancellationToken, url, query, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executeforextent-method">GeoBlazor Docs</a>
    ///     Gets the extent of the features that satisfy the input query.
    ///     param query Specifies the attributes and spatial filter of the query.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeForExtent">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "query">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<ExtentQueryResult?> ExecuteForExtent(string url, Query query, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<ExtentQueryResult?>(nameof(QueryService), nameof(ExecuteForExtent), QueryResultsMaxSizeLimit, cancellationToken, url, query, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executeforids-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-Query.html">Query</a> against the layer specified in the url parameter.
    ///     param query Specifies the attributes and spatial filter of the query.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeForIds">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "query">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<long[]?> ExecuteForIds(string url, Query query, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<long[]?>(nameof(QueryService), nameof(ExecuteForIds), QueryResultsMaxSizeLimit, cancellationToken, url, query, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executefortopcount-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html">TopFeaturesQuery</a> against a feature service and returns
    ///     the count of features or records that satisfy the query.
    ///     param topFeaturesQuery Specifies the attributes, spatial, temporal, and top filter of the query. The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html#topFilter">topFilter</a> parameter must be set.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeForTopCount">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "topFeaturesQuery">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<int?> ExecuteForTopCount(string url, TopFeaturesQuery topFeaturesQuery, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<int?>(nameof(QueryService), nameof(ExecuteForTopCount), QueryResultsMaxSizeLimit, cancellationToken, url, topFeaturesQuery, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executefortopextents-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html">TopFeaturesQuery</a> against a feature service and returns
    ///     the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-geometry-Extent.html">Extent</a> of features that satisfy the query.
    ///     param topFeaturesQuery Specifies the attributes, spatial, temporal, and top filter of the query. The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html#topFilter">topFilter</a> parameter must be set.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeForTopExtents">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "topFeaturesQuery">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<ExtentQueryResult?> ExecuteForTopExtents(string url, TopFeaturesQuery topFeaturesQuery, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<ExtentQueryResult?>(nameof(QueryService), nameof(ExecuteForTopExtents), QueryResultsMaxSizeLimit, cancellationToken, url, topFeaturesQuery, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executefortopids-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html">TopFeaturesQuery</a> against a feature service and returns an
    ///     array of Object IDs of features that satisfy the query.
    ///     param topFeaturesQuery Specifies the attributes, spatial, temporal, and top filter of the query. The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html#topFilter">topFilter</a> parameter must be set.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeForTopIds">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "topFeaturesQuery">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<long[]?> ExecuteForTopIds(string url, TopFeaturesQuery topFeaturesQuery, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<long[]?>(nameof(QueryService), nameof(ExecuteForTopIds), QueryResultsMaxSizeLimit, cancellationToken, url, topFeaturesQuery, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executequeryjson-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-Query.html">Query</a> against the layer specified in the url parameter.
    ///     param query Specifies the attributes and spatial filter of the query.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeQueryJSON">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "query">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<FeatureSet?> ExecuteQueryJSON(string url, Query query, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<FeatureSet?>(nameof(QueryService), nameof(ExecuteQueryJSON), QueryResultsMaxSizeLimit, cancellationToken, url, query, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executequerypbf-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-Query.html">Query</a> against the layer specified in the url parameter.
    ///     param query Specifies the attributes and spatial filter of the query.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeQueryPBF">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "query">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<FeatureSet?> ExecuteQueryPBF(string url, Query query, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<FeatureSet?>(nameof(QueryService), nameof(ExecuteQueryPBF), QueryResultsMaxSizeLimit, cancellationToken, url, query, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executerelationshipquery-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-RelationshipQuery.html">RelationshipQuery</a> against the layer or table specified in the url parameter.
    ///     param relationshipQuery Specifies relationship parameters for querying related features or records from a layer or a table.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeRelationshipQuery">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "relationshipQuery">
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<RelatedFeaturesQueryResult?> ExecuteRelationshipQuery(string url, RelationshipQuery relationshipQuery, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<RelatedFeaturesQueryResult?>(nameof(QueryService), nameof(ExecuteRelationshipQuery), QueryResultsMaxSizeLimit, cancellationToken, url, relationshipQuery, requestOptions);
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.queryservice#queryservice.executetopfeaturesquery-method">GeoBlazor Docs</a>
    ///     Executes a <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html">TopFeaturesQuery</a> against a feature service and returns a
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-FeatureSet.html">FeatureSet</a> once the promise resolves.
    ///     param topFeaturesQuery Specifies the attributes, spatial, temporal, and top filter of the query. The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-TopFeaturesQuery.html#topFilter">topFilter</a> parameter must be set.
    ///     param requestOptions Additional <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-request.html#request">options</a> to be used for the data request.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-query.html#executeTopFeaturesQuery">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a feature layer (usually of a Feature Service Layer or Map Service Layer).
    /// </param>
    /// <param name = "topFeaturesQuery">
    /// </param>
    /// <param name = "outSpatialReference">
    ///     The desired output spatial reference.
    /// </param>
    /// <param name = "requestOptions">
    /// </param>
    /// <param name = "cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<FeatureSet?> ExecuteTopFeaturesQuery(string url, TopFeaturesQuery topFeaturesQuery, SpatialReference outSpatialReference, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<FeatureSet?>(nameof(QueryService), nameof(ExecuteTopFeaturesQuery), QueryResultsMaxSizeLimit, cancellationToken, url, topFeaturesQuery, outSpatialReference, requestOptions);
    }
}