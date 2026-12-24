namespace dymaptic.GeoBlazor.Components.Operators;

public partial class GeodeticUtilsOperator
{
    /// <inheritdoc />
    protected override string ComponentName => "geodeticUtilsOperator";

    /// <summary>
    ///     Geodetically calculates the distance and direction between two points.
    ///     Unless the <c>Unit</c> option is set, the distance is in meters.
    /// </summary>
    /// <param name="point1">
    ///     The starting point.
    /// </param>
    /// <param name="point2">
    ///     The ending point.
    /// </param>
    /// <param name="options">
    ///     Additional options.
    /// </param>
    /// <param name="cancellationToken">
    ///     The cancellation token to cancel the asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    [CodeGenerationIgnore]
    public async Task<CalculateDistanceAndAzimuthResult?> CalculateDistanceAndAzimuth(Point point1,
        Point point2,
        GeodeticUtilsOperatorOptions? options = null,
        CancellationToken cancellationToken = default)
    {
        CalculateDistanceAndAzimuthResult? result = await InvokeAsync<CalculateDistanceAndAzimuthResult>(
            nameof(GeodeticUtilsOperator), nameof(CalculateDistanceAndAzimuth), QueryResultsMaxSizeLimit,
            cancellationToken,
            point1,
            point2,
            options);

        return result;
    }

    /// <summary>
    ///     Loads this module's dependencies.
    /// </summary>
    /// <param name="cancellationToken">
    ///     The cancellation token to cancel the asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<string?> Load(CancellationToken cancellationToken = default)
    {
        string? result = await InvokeAsync<string>(nameof(GeodeticUtilsOperator), nameof(Load),
            QueryResultsMaxSizeLimit,
            cancellationToken);

        return result;
    }

    /// <summary>
    ///     Geodetically calculates the point at the given distance and azimuth from a starting point.
    /// </summary>
    /// <param name="point">
    ///     The starting point.
    /// </param>
    /// <param name="distance">
    ///     The distance to travel. Unless the <c>Unit</c> option is set, the distance is in meters.
    /// </param>
    /// <param name="azimuth">
    ///     The direction of travel in degrees, measured clockwise from due north.
    /// </param>
    /// <param name="options">
    ///     Additional options.
    /// </param>
    /// <param name="cancellationToken">
    ///     The cancellation token to cancel the asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    [CodeGenerationIgnore]
    public async Task<Point?> PointFromDistance(Point point,
        double distance,
        double azimuth,
        GeodeticUtilsOperatorOptions? options = null,
        CancellationToken cancellationToken = default)
    {
        Point? result = await InvokeAsync<Point>(nameof(GeodeticUtilsOperator), nameof(PointFromDistance),
            QueryResultsMaxSizeLimit,
            cancellationToken,
            point,
            distance,
            azimuth,
            options);

        result?.UpdateGeoBlazorReferences(CoreJsModule!, null, null);

        return result;
    }
}
