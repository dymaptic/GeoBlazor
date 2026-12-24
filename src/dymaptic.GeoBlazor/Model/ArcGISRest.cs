namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Provides access to the ArcGIS REST API via JavaScript. This class is a work in progress, only QueryDemographicData is currently implemented.
/// </summary>
[CodeGenerationIgnore]
public class ArcGISRest(
    IAppValidator appValidator,
    IJSRuntime jsRuntime,
    JsModuleManager jsModuleManager,
    AuthenticationManager authenticationManager)
    : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc />
    protected override string ComponentName => "arcGisRest";

    /// <summary>
    ///     Queries demographic data for the given point, and returns a list of features at that point.
    /// </summary>
    /// <param name="mapPoint">
    ///     The point to query.
    /// </param>
    /// <param name="cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [SerializedMethod]
    public async Task<Graphic[]> QueryDemographicData(Point mapPoint, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<Graphic[]>(nameof(ArcGISRest), nameof(QueryDemographicData),
            QueryResultsMaxSizeLimit, cancellationToken, mapPoint);
    }

    /// <summary>
    ///     Retrieves data from a remote server or uploads a file from a user's computer. If the request returns an Error, the error object will include the details specified in EsriErrorDetails.
    /// </summary>
    /// <param name="url">
    ///     The URL to request data from.
    /// </param>
    /// <param name="options">
    ///     The options specified by the user in the data request. See <see cref="RequestOptions"/> for available properties.
    /// </param>
    /// <param name="cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [SerializedMethod]
    public async Task<RequestResponse> Request(string url, RequestOptions options,
        CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<RequestResponse>(nameof(ArcGISRest), nameof(Request),
            QueryResultsMaxSizeLimit, cancellationToken, url, options);
    }

    /// <summary>
    ///    Retrieves data from a remote server or uploads a file from a user's computer. If the request returns an Error, the error object will include the details specified in EsriErrorDetails.
    /// </summary>
    /// <param name="url">
    ///     The URL to request data from.
    /// </param>
    /// <param name="options">
    ///     The options specified by the user in the data request. See <see cref="RequestOptions"/> for available properties.
    /// </param>
    /// <typeparam name="T">
    ///     The type of expected Response Data to deserialize.
    /// </typeparam>
    /// <param name="cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [SerializedMethod]
    public async Task<RequestResponse<T>> Request<T>(string url, RequestOptions options,
        CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<RequestResponse<T>>(nameof(ArcGISRest), nameof(Request),
            QueryResultsMaxSizeLimit, cancellationToken, url, options);
    }
}