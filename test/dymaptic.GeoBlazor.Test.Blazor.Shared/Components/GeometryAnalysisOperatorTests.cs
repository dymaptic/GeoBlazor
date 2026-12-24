using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Components.Logic;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Components.Operators;
using Microsoft.AspNetCore.Components;


namespace dymaptic.GeoBlazor.Test.Blazor.Shared.Components;

/// <summary>
///     Exercises the geometry analysis operator family from Pro issue #235: boundary, centroid, convex hull,
///     label point, and minimum bounding circle. All inputs use a planar spatial reference (102100) so the
///     expected values are plain Cartesian arithmetic.
/// </summary>
[TestClass]
[TestCategory(nameof(LogicComponent))]
[TestCategory(nameof(LogicComponent))]
public class GeometryAnalysisOperatorTests : TestRunnerBase
{
    [Inject]
    public required BoundaryOperator BoundaryOperator { get; set; }

    [Inject]
    public required CentroidOperator CentroidOperator { get; set; }

    [Inject]
    public required ConvexHullOperator ConvexHullOperator { get; set; }

    [Inject]
    public required LabelPointOperator LabelPointOperator { get; set; }

    [Inject]
    public required MinimumBoundingCircleOperator MinimumBoundingCircleOperator { get; set; }

    #region BoundaryOperator

    [TestMethod]
    public async Task TestBoundaryOfPolygonIsPolyline()
    {
        Geometry? result = (Geometry?)await BoundaryOperator.Execute(Square(0, 0, 10));

        Assert.IsNotNull(result);
        Polyline boundary = Assert.IsInstanceOfType<Polyline>(result);
        Assert.HasCount(1, boundary.Paths);
        (double minX, double minY, double maxX, double maxY) = Bounds(boundary.Paths);
        Assert.AreEqual(0, minX, Tolerance);
        Assert.AreEqual(0, minY, Tolerance);
        Assert.AreEqual(10, maxX, Tolerance);
        Assert.AreEqual(10, maxY, Tolerance);
    }

    // Boundary of a polyline is a multipoint. buildDotNetMultipoint maps the ArcGIS coordinate arrays to the
    // point objects Multipoint.Points expects, so the result decodes like any other geometry.
    [TestMethod]
    public async Task TestBoundaryOfPolylineIsEndpoints()
    {
        Polyline line = new([[new MapPoint(0, 0), new MapPoint(5, 5), new MapPoint(10, 0)]],
            new SpatialReference(102100));

        Geometry? result = (Geometry?)await BoundaryOperator.Execute(line);

        Assert.IsNotNull(result);
        Multipoint endpoints = Assert.IsInstanceOfType<Multipoint>(result);
        Assert.IsNotNull(endpoints.Points);
        Assert.HasCount(2, endpoints.Points);
    }

    [TestMethod]
    public async Task TestBoundaryExecuteManyReturnsOnePerInput()
    {
        IGeometryWithoutMeshUnion[]? result = await BoundaryOperator.ExecuteMany([Square(0, 0, 10), Square(20, 20, 10)]);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.All(g => g is Polyline));
    }

    #endregion

    #region CentroidOperator

    [TestMethod]
    public async Task TestCentroidOfSquare()
    {
        Point? result = await CentroidOperator.Execute(Square(0, 0, 10));

        Assert.IsNotNull(result);
        Assert.AreEqual(5, result.X!.Value, Tolerance);
        Assert.AreEqual(5, result.Y!.Value, Tolerance);
    }

    [TestMethod]
    public async Task TestCentroidOfTriangle()
    {
        Polygon triangle = new([[new MapPoint(0, 0), new MapPoint(0, 6), new MapPoint(6, 0), new MapPoint(0, 0)]],
            new SpatialReference(102100));

        Point? result = await CentroidOperator.Execute(triangle);

        Assert.IsNotNull(result);
        Assert.AreEqual(2, result.X!.Value, Tolerance);
        Assert.AreEqual(2, result.Y!.Value, Tolerance);
    }

    [TestMethod]
    public async Task TestCentroidOfPolyline()
    {
        Polyline line = new([[new MapPoint(0, 0), new MapPoint(10, 0)]], new SpatialReference(102100));

        Point? result = await CentroidOperator.Execute(line);

        Assert.IsNotNull(result);
        Assert.AreEqual(5, result.X!.Value, Tolerance);
        Assert.AreEqual(0, result.Y!.Value, Tolerance);
    }

    [TestMethod]
    public async Task TestCentroidOfMultipoint()
    {
        Multipoint points = new(points: [new Point(0, 0), new Point(10, 0), new Point(10, 10), new Point(0, 10)],
            spatialReference: new SpatialReference(102100));

        Point? result = await CentroidOperator.Execute(points);

        Assert.IsNotNull(result);
        Assert.AreEqual(5, result.X!.Value, Tolerance);
        Assert.AreEqual(5, result.Y!.Value, Tolerance);
    }

    #endregion

    #region ConvexHullOperator

    [TestMethod]
    public async Task TestConvexHullOfLShapeIsItsBoundingSquare()
    {
        Geometry? result = (Geometry?)await ConvexHullOperator.Execute(LShape());

        Assert.IsNotNull(result);
        Polygon hull = Assert.IsInstanceOfType<Polygon>(result);
        (double minX, double minY, double maxX, double maxY) = Bounds(hull.Rings);
        Assert.AreEqual(0, minX, Tolerance);
        Assert.AreEqual(0, minY, Tolerance);
        Assert.AreEqual(10, maxX, Tolerance);
        Assert.AreEqual(10, maxY, Tolerance);
    }

    [TestMethod]
    public async Task TestConvexHullExecuteManyWithoutMerge()
    {
        IGeometryWithoutMeshUnion[]? result = await ConvexHullOperator.ExecuteMany([Square(0, 0, 10), Square(20, 20, 10)],
            merge: false);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
    }

    [TestMethod]
    public async Task TestConvexHullExecuteManyDefaultsToNoMerge()
    {
        IGeometryWithoutMeshUnion[]? result = await ConvexHullOperator.ExecuteMany([Square(0, 0, 10), Square(20, 20, 10)]);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
    }

    [TestMethod]
    public async Task TestConvexHullExecuteManyWithMerge()
    {
        IGeometryWithoutMeshUnion[]? result = await ConvexHullOperator.ExecuteMany([Square(0, 0, 10), Square(20, 20, 10)],
            merge: true);

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        Polygon hull = Assert.IsInstanceOfType<Polygon>(result[0]);
        (double minX, double minY, double maxX, double maxY) = Bounds(hull.Rings);
        Assert.AreEqual(0, minX, Tolerance);
        Assert.AreEqual(0, minY, Tolerance);
        Assert.AreEqual(30, maxX, Tolerance);
        Assert.AreEqual(30, maxY, Tolerance);
    }

    [TestMethod]
    public async Task TestIsConvexForSquare()
    {
        bool? result = await ConvexHullOperator.IsConvex(Square(0, 0, 10));

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task TestIsConvexForLShape()
    {
        bool? result = await ConvexHullOperator.IsConvex(LShape());

        Assert.IsFalse(result);
    }

    #endregion

    #region LabelPointOperator

    [TestMethod]
    public async Task TestLabelPointFallsInsideSquare()
    {
        Point? result = await LabelPointOperator.Execute(Square(0, 0, 10));

        Assert.IsNotNull(result);
        Assert.IsGreaterThan(0, result.X!.Value);
        Assert.IsLessThan(10, result.X!.Value);
        Assert.IsGreaterThan(0, result.Y!.Value);
        Assert.IsLessThan(10, result.Y!.Value);
    }

    [TestMethod]
    public async Task TestLabelPointAvoidsNotchOfLShape()
    {
        Point? result = await LabelPointOperator.Execute(LShape());

        Assert.IsNotNull(result);
        // The L-shape's notch is the square (5,5)-(10,10); a label point must sit in the polygon body.
        double x = result.X!.Value;
        double y = result.Y!.Value;
        Assert.IsTrue(x > 0 && x < 10 && y > 0 && y < 10, $"Label point ({x}, {y}) is outside the polygon.");
        Assert.IsFalse(x >= 5 && y >= 5, $"Label point ({x}, {y}) is in the L-shape's notch.");
    }

    [TestMethod]
    public async Task TestLabelPointExecuteManyReturnsOnePerInput()
    {
        Point[]? result = await LabelPointOperator.ExecuteMany([Square(0, 0, 10), Square(20, 20, 10)]);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsGreaterThan(20, result[1].X!.Value);
        Assert.IsLessThan(30, result[1].X!.Value);
    }

    #endregion

    #region MinimumBoundingCircleOperator

    [TestMethod]
    public async Task TestMinimumBoundingCircleOfSquare()
    {
        Polygon? result = await MinimumBoundingCircleOperator.Execute(Square(0, 0, 10));

        Assert.IsNotNull(result);
        // The circle through a 10x10 square's corners has radius 10 * sqrt(2) / 2 and is centered at (5, 5).
        double expectedRadius = 10 * Math.Sqrt(2) / 2;
        (double minX, double minY, double maxX, double maxY) = Bounds(result.Rings);
        Assert.AreEqual(5 - expectedRadius, minX, CircleTolerance);
        Assert.AreEqual(5 - expectedRadius, minY, CircleTolerance);
        Assert.AreEqual(5 + expectedRadius, maxX, CircleTolerance);
        Assert.AreEqual(5 + expectedRadius, maxY, CircleTolerance);
    }

    [TestMethod]
    public async Task TestMinimumBoundingCircleExecuteManyWithoutMerge()
    {
        Polygon[]? result = await MinimumBoundingCircleOperator.ExecuteMany(
            [Square(0, 0, 10), Square(100, 100, 10)], merge: false);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
    }

    [TestMethod]
    public async Task TestMinimumBoundingCircleExecuteManyWithMerge()
    {
        Polygon[]? result = await MinimumBoundingCircleOperator.ExecuteMany(
            [Square(0, 0, 10), Square(100, 100, 10)], merge: true);

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        // The circle through the far corners (0,0) and (110,110) is centered at (55, 55) with radius 110 * sqrt(2) / 2.
        double expectedRadius = 110 * Math.Sqrt(2) / 2;
        (double minX, double minY, double maxX, double maxY) = Bounds(result[0].Rings);
        Assert.AreEqual(55 - expectedRadius, minX, CircleTolerance);
        Assert.AreEqual(55 - expectedRadius, minY, CircleTolerance);
        Assert.AreEqual(55 + expectedRadius, maxX, CircleTolerance);
        Assert.AreEqual(55 + expectedRadius, maxY, CircleTolerance);
    }

    [TestMethod]
    public async Task TestMinimumBoundingCircleExecuteManyDefaultsToNoMerge()
    {
        Polygon[]? result = await MinimumBoundingCircleOperator.ExecuteMany([Square(0, 0, 10), Square(100, 100, 10)]);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
    }

    #endregion

    private const double Tolerance = 0.001;

    // The circle comes back as a densified polygon, so its extent only approximates the exact radius.
    private const double CircleTolerance = 0.5;

    private static Polygon Square(double x, double y, double size)
    {
        return new Polygon([
            [
                new MapPoint(x, y),
                new MapPoint(x, y + size),
                new MapPoint(x + size, y + size),
                new MapPoint(x + size, y),
                new MapPoint(x, y)
            ]
        ], new SpatialReference(102100));
    }

    /// <summary>
    ///     A 10x10 square with the upper-right 5x5 quadrant removed.
    /// </summary>
    private static Polygon LShape()
    {
        return new Polygon([
            [
                new MapPoint(0, 0),
                new MapPoint(0, 10),
                new MapPoint(5, 10),
                new MapPoint(5, 5),
                new MapPoint(10, 5),
                new MapPoint(10, 0),
                new MapPoint(0, 0)
            ]
        ], new SpatialReference(102100));
    }

    private static (double MinX, double MinY, double MaxX, double MaxY) Bounds(IEnumerable<MapPath> paths)
    {
        MapPoint[] points = paths.SelectMany(p => p).ToArray();

        return (points.Min(p => p[0]), points.Min(p => p[1]), points.Max(p => p[0]), points.Max(p => p[1]));
    }
}
