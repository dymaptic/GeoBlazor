namespace dymaptic.GeoBlazor.Components.Logic;
/// <summary>
///     <a target="_blank" 
///href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.logic.routeservice">
///         GeoBlazor
///         Docs
///     </a>
///     Find routes between two or more locations and optionally get driving directions.
///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-route.html">
///         ArcGIS
///         Maps SDK for JavaScript
///     </a>
/// </summary>
[CodeGenerationIgnore]
public class RouteService(IAppValidator appValidator, IJSRuntime jsRuntime, JsModuleManager jsModuleManager, AuthenticationManager authenticationManager) : LogicComponent(appValidator, jsRuntime, jsModuleManager, authenticationManager)
{
    /// <inheritdoc/>
    protected override string ComponentName => nameof(RouteService).ToLowerFirstChar();

    /// <summary>
    ///     Solves the route against the route layer with the route parameters.
    /// </summary>
    /// <param name = "url">
    ///     URL to the ArcGIS Server REST resource that represents a network analysis service.
    /// </param>
    /// <param name = "routeParameters">
    ///     Route parameters used as input to generate the route.
    /// </param>
    /// <param name = "requestOptions">
    ///     Additional options to be used for the data request.
    /// </param>
    /// <param name = "cancellationToken">
    ///     The cancellation token to use for the operation.
    /// </param>
    [CodeGenerationIgnore]
    [SerializedMethod]
    public async Task<RouteSolveResult> Solve(string url, RouteParameters routeParameters, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)
    {
        return await InvokeAsync<RouteSolveResult>(nameof(RouteService), nameof(Solve), QueryResultsMaxSizeLimit, cancellationToken, url, routeParameters, requestOptions, DotNetComponentReference);
    }
}