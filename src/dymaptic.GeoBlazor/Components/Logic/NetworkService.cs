namespace dymaptic.GeoBlazor.Components.Logic;
/// <summary>
///     <a target="_blank" 
///href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.networkservice">
///         GeoBlazor
///         Docs
///     </a>
///     This modules contains functions for working with network services.
///     <a target="_blank" 
///href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-networkService.html">
///         ArcGIS Maps
///         SDK for JavaScript
///     </a>
/// </summary>
[CodeGenerationIgnore]
public class NetworkService(IAppValidator appValidator, IJSRuntime jsRuntime, JsModuleManager jsModuleManager, AuthenticationManager authenticationManager) : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc/>
    protected override string ComponentName => nameof(NetworkService).ToLowerFirstChar();

    /// <summary>
    ///     Retrieve a description of the network service.
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a network analysis service.
    /// </param>
    /// <param name = "apiKey">
    ///     An authorization string used to access a resource or service (see API keys).
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional options to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [CodeGenerationIgnore]
    [SerializedMethod]
    public async Task<ServiceDescription> FetchServiceDescription(string url, string? apiKey = null, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        await Initialize(cancellationToken);
        apiKey ??= AuthenticationManager.ApiKey;
        return await InvokeAsync<ServiceDescription>(nameof(NetworkService), nameof(FetchServiceDescription), QueryResultsMaxSizeLimit, cancellationToken, url, apiKey, requestOptions);
    }
}