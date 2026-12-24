using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Components.Logic;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Options;
using dymaptic.GeoBlazor.Results;
using dymaptic.GeoBlazor.Components.Operators;
using Microsoft.AspNetCore.Components;


namespace dymaptic.GeoBlazor.Test.Blazor.Shared.Components;

[TestClass]
[TestCategory(nameof(LogicComponent))]
[TestCategory(nameof(LogicComponent))]
public class OperatorTests : TestRunnerBase
{
    [Inject]
    public required AffineTransformOperator AffineTransformOperator { get; set; }

    [Inject]
    public required ContainsOperator ContainsOperator { get; set; }

    [Inject]
    public required CrossesOperator CrossesOperator { get; set; }

    [Inject]
    public required DisjointOperator DisjointOperator { get; set; }

    [Inject]
    public required EqualsOperator EqualsOperator { get; set; }

    [Inject]
    public required IntersectsOperator IntersectsOperator { get; set; }

    [Inject]
    public required AreaOperator AreaOperator { get; set; }

    [Inject]
    public required BufferOperator BufferOperator { get; set; }

    [Inject]
    public required DistanceOperator DistanceOperator { get; set; }

    [Inject]
    public required GeodesicBufferOperator GeodesicBufferOperator { get; set; }

    [Inject]
    public required GeodeticAreaOperator GeodeticAreaOperator { get; set; }

    [Inject]
    public required GeodeticDistanceOperator GeodeticDistanceOperator { get; set; }

    [Inject]
    public required GeodeticLengthOperator GeodeticLengthOperator { get; set; }

    [Inject]
    public required GraphicBufferOperator GraphicBufferOperator { get; set; }

    [Inject]
    public required LengthOperator LengthOperator { get; set; }

    [Inject]
    public required ClipOperator ClipOperator { get; set; }

    [Inject]
    public required CutOperator CutOperator { get; set; }

    [Inject]
    public required DensifyOperator DensifyOperator { get; set; }

    [Inject]
    public required DifferenceOperator DifferenceOperator { get; set; }

    [Inject]
    public required ExtendOperator ExtendOperator { get; set; }

    [Inject]
    public required GeneralizeOperator GeneralizeOperator { get; set; }

    [Inject]
    public required IntersectionOperator IntersectionOperator { get; set; }

    [Inject]
    public required MultiPartToSinglePartOperator MultiPartToSinglePartOperator { get; set; }

    [Inject]
    public required OverlapsOperator OverlapsOperator { get; set; }

    [Inject]
    public required RelateOperator RelateOperator { get; set; }

    [Inject]
    public required TouchesOperator TouchesOperator { get; set; }

    [Inject]
    public required WithinOperator WithinOperator { get; set; }

    [Inject]
    public required ProjectOperator ProjectOperator { get; set; }

    [Inject]
    public required ShapePreservingProjectOperator ShapePreservingProjectOperator { get; set; }

    [Inject]
    public required OffsetOperator OffsetOperator { get; set; }

    [Inject]
    public required ReshapeOperator ReshapeOperator { get; set; }

    [Inject]
    public required SimplifyOperator SimplifyOperator { get; set; }

    [Inject]
    public required SimplifyOGCOperator SimplifyOGCOperator { get; set; }

    [Inject]
    public required SymmetricDifferenceOperator SymmetricDifferenceOperator { get; set; }

    [Inject]
    public required UnionOperator UnionOperator { get; set; }

    [Inject]
    public required AlphaShapeOperator AlphaShapeOperator { get; set; }

    [Inject]
    public required AutoCompleteOperator AutoCompleteOperator { get; set; }

    [Inject]
    public required GeodesicProximityOperator GeodesicProximityOperator { get; set; }

    [Inject]
    public required GeodeticDensifyOperator GeodeticDensifyOperator { get; set; }

    [Inject]
    public required IntegrateOperator IntegrateOperator { get; set; }

    [Inject]
    public required IsNearOperator IsNearOperator { get; set; }

    [Inject]
    public required LinesToPolygonsOperator LinesToPolygonsOperator { get; set; }

    [Inject]
    public required LocateBetweenOperator LocateBetweenOperator { get; set; }

    [Inject]
    public required PolygonOverlayOperator PolygonOverlayOperator { get; set; }

    [Inject]
    public required PolygonSlicerOperator PolygonSlicerOperator { get; set; }

    [Inject]
    public required ProximityOperator ProximityOperator { get; set; }

    [Inject]
    public required GeodeticUtilsOperator GeodeticUtilsOperator { get; set; }

    [TestMethod]
    public async Task TestAffineTransformTranslatesPoint()
    {

        Point point = new(x: 2, y: 3, spatialReference: new SpatialReference(3857));
        await using Transformation transformation = new();
        transformation.CoreJsModule = await JsModuleManager.GetCoreJsModule(JsRuntime, CancellationToken.None);

        // Materialize the identity transformation before invoking its JavaScript-backed Shift method.
        Assert.IsNotNull(await AffineTransformOperator.Execute(point, transformation));
        Assert.IsNotNull(await transformation.Shift(10, -5));

        Geometry? result = (Geometry?)await AffineTransformOperator.Execute(point, transformation);

        Assert.IsInstanceOfType<Point>(result);
        Point translatedPoint = (Point)result;
        Assert.AreEqual(12d, translatedPoint.X);
        Assert.AreEqual(-2d, translatedPoint.Y);
        Assert.IsNotNull(translatedPoint.SpatialReference);
        Assert.AreEqual(3857, translatedPoint.SpatialReference.Wkid);
    }

    [TestMethod]
    public async Task TestProjectPointFromWgs84ToWebMercator()
    {
        Point point = new(x: 10, y: 45, spatialReference: new SpatialReference(4326));

        Geometry? result = (Geometry?)await ProjectOperator.Execute(point, new SpatialReference(3857));

        Assert.IsInstanceOfType<Point>(result);
        Point projectedPoint = (Point)result;
        Assert.IsNotNull(projectedPoint.X);
        Assert.IsNotNull(projectedPoint.Y);
        Assert.AreEqual(1113194.9079, projectedPoint.X.Value, 0.01);
        Assert.AreEqual(5621521.4862, projectedPoint.Y.Value, 0.01);
        Assert.IsNotNull(projectedPoint.SpatialReference);
        Assert.AreEqual(3857, projectedPoint.SpatialReference.Wkid);
    }

    [TestMethod]
    public async Task TestShapePreservingProjectPolylineFromWgs84ToWebMercator()
    {
        Polyline polyline = new([[new MapPoint(0, 0), new MapPoint(10, 45)]], new SpatialReference(4326));

        Geometry? result = (Geometry?)await ShapePreservingProjectOperator.Execute(polyline, new SpatialReference(3857));

        Assert.IsInstanceOfType<Polyline>(result);
        Polyline projectedPolyline = (Polyline)result;
        Assert.HasCount(1, projectedPolyline.Paths);
        MapPath path = projectedPolyline.Paths[0];
        Assert.IsGreaterThanOrEqualTo(2, path.Count);
        Assert.AreEqual(0d, path[0][0], 0.01);
        Assert.AreEqual(0d, path[0][1], 0.01);
        Assert.AreEqual(1113194.9079, path[^1][0], 0.01);
        Assert.AreEqual(5621521.4862, path[^1][1], 0.01);
        Assert.IsNotNull(projectedPolyline.SpatialReference);
        Assert.AreEqual(3857, projectedPolyline.SpatialReference.Wkid);
    }

    [TestMethod]
    public async Task ContainsReturnsTrueForNestedPolygons()
    {
        Polygon outer = CreateSquare(0, 0, 10, 10);
        Polygon inner = CreateSquare(2, 2, 4, 4);

        bool? result = await ContainsOperator.Execute(outer, inner);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task CrossesReturnsTrueForLinePassingThroughPolygon()
    {
        Polygon polygon = CreateSquare(0, 0, 10, 10);
        Polyline line = new([[
            new MapPoint(-5, 5),
            new MapPoint(15, 5)
        ]], spatialReference);

        bool? result = await CrossesOperator.Execute(line, polygon);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task DisjointReturnsTrueForSeparatedPolygons()
    {
        Polygon first = CreateSquare(0, 0, 10, 10);
        Polygon second = CreateSquare(20, 20, 30, 30);

        bool? result = await DisjointOperator.Execute(first, second);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task EqualsReturnsTrueForMatchingPolygons()
    {
        Polygon first = CreateSquare(0, 0, 10, 10);
        Polygon second = CreateSquare(0, 0, 10, 10);

        bool? result = await EqualsOperator.Execute(first, second);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task IntersectsReturnsTrueForOverlappingPolygons()
    {
        Polygon first = CreateSquare(0, 0, 10, 10);
        Polygon second = CreateSquare(5, 5, 15, 15);

        bool? result = await IntersectsOperator.Execute(first, second);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task OverlapsReturnsTrueForPartiallyOverlappingPolygons()
    {
        Polygon first = CreateSquare(0, 0, 10, 10);
        Polygon second = CreateSquare(5, 5, 15, 15);

        bool? result = await OverlapsOperator.Execute(first, second);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task RelateReturnsTrueWhenPolygonInteriorsIntersect()
    {
        Polygon first = CreateSquare(0, 0, 10, 10);
        Polygon second = CreateSquare(5, 5, 15, 15);

        bool? result = await RelateOperator.Execute(first, second, "T********");

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task TouchesReturnsTrueForPolygonsSharingBoundary()
    {
        Polygon first = CreateSquare(0, 0, 10, 10);
        Polygon second = CreateSquare(10, 0, 20, 10);

        bool? result = await TouchesOperator.Execute(first, second);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task WithinReturnsTrueForNestedPolygons()
    {
        Polygon inner = CreateSquare(2, 2, 4, 4);
        Polygon outer = CreateSquare(0, 0, 10, 10);

        bool? result = await WithinOperator.Execute(inner, outer);

        Assert.IsTrue(result);
    }

    [TestMethod]
    public async Task TestPlanarMeasurements()
    {
        SpatialReference spatialReference = new(102100);
        Polygon square = CreateSquare(spatialReference);
        Polyline line = CreateThreeFourFiveLine(spatialReference);
        Point start = new(x: 0, y: 0, spatialReference: spatialReference);
        Point end = new(x: 3, y: 4, spatialReference: spatialReference);

        double? area = await AreaOperator.Execute(square, AreaUnit.SquareMeters);
        double? length = await LengthOperator.Execute(line, Unit.Meters);
        double? distance = await DistanceOperator.Execute(start, end, Unit.Meters);

        Assert.IsNotNull(area);
        Assert.AreEqual(100d, area.Value, 0.001d);
        Assert.IsNotNull(length);
        Assert.AreEqual(5d, length.Value, 0.001d);
        Assert.IsNotNull(distance);
        Assert.AreEqual(5d, distance.Value, 0.001d);
    }

    [TestMethod]
    public async Task TestPlanarBufferOperations()
    {
        SpatialReference spatialReference = new(102100);
        Point firstPoint = new(x: 0, y: 0, spatialReference: spatialReference);
        Point secondPoint = new(x: 30, y: 0, spatialReference: spatialReference);

        Polygon? singleBuffer = await BufferOperator.Execute(firstPoint, 10, Unit.Meters);
        Polygon[]? multipleBuffers = await BufferOperator.ExecuteMany(
            [firstPoint, secondPoint],
            [10, 5],
            new BufferOperatorExecuteManyOptions(Unit.Meters));

        AssertBuffer(singleBuffer, 102100, -10, 10);
        Assert.IsNotNull(multipleBuffers);
        Assert.HasCount(2, multipleBuffers);
        AssertBuffer(multipleBuffers[0], 102100, -10, 10);
        AssertBuffer(multipleBuffers[1], 102100, 25, 35);
    }

    [TestMethod]
    public async Task TestGeodesicBufferOperations()
    {
        SpatialReference spatialReference = new(4326);
        Point firstPoint = new(x: 0, y: 0, spatialReference: spatialReference);
        Point secondPoint = new(x: 1, y: 0, spatialReference: spatialReference);
        GeodesicBufferOperatorExecuteOptions options = new(null, null, Unit.Kilometers);
        GeodesicBufferOperatorExecuteManyOptions manyOptions = new(null, null, Unit.Kilometers);

        await GeodesicBufferOperator.Load();
        Assert.IsTrue(await GeodesicBufferOperator.IsLoaded());
        Polygon? singleBuffer = await GeodesicBufferOperator.Execute(firstPoint, 1, options);
        Polygon[]? multipleBuffers = await GeodesicBufferOperator.ExecuteMany(
            [firstPoint, secondPoint], [1, 2], manyOptions);

        AssertBuffer(singleBuffer, 4326, -0.008, 0.008);
        Assert.IsNotNull(multipleBuffers);
        Assert.HasCount(2, multipleBuffers);
        AssertBuffer(multipleBuffers[0], 4326, -0.008, 0.008);
        AssertBuffer(multipleBuffers[1], 4326, 0.985, 1.015);
    }

    [TestMethod]
    public async Task TestGraphicBufferOperation()
    {
        SpatialReference spatialReference = new(102100);
        Polyline line = new([
            [
                new MapPoint(0, 0),
                new MapPoint(10, 0)
            ]
        ], spatialReference);
        GraphicBufferOperatorOptions options = new(Unit: Unit.Meters);

        Polygon[]? buffers = await GraphicBufferOperator.ExecuteMany(
            [line], [2], Join.Round, GraphicBufferOperatorCap.Round, options);

        Assert.IsNotNull(buffers);
        Assert.HasCount(1, buffers);
        AssertBuffer(buffers[0], 102100, -2, 12);
    }

    [TestMethod]
    public async Task TestGeodeticMeasurements()
    {
        SpatialReference spatialReference = new(4326);
        Polygon square = CreateSquare(spatialReference, 1);
        Polyline line = new([
            [
                new MapPoint(0, 0),
                new MapPoint(1, 0)
            ]
        ], spatialReference);
        Point start = new(x: 0, y: 0, spatialReference: spatialReference);
        Point end = new(x: 1, y: 0, spatialReference: spatialReference);

        await GeodeticAreaOperator.Load();
        Assert.IsTrue(await GeodeticAreaOperator.IsLoaded());
        await GeodeticDistanceOperator.Load();
        Assert.IsTrue(await GeodeticDistanceOperator.IsLoaded());
        await GeodeticLengthOperator.Load();
        Assert.IsTrue(await GeodeticLengthOperator.IsLoaded());
        double? area = await GeodeticAreaOperator.Execute(
            square, new GeodeticAreaOperatorOptions(Unit: AreaUnit.SquareKilometers));
        double? distance = await GeodeticDistanceOperator.Execute(
            start, end, new GeodeticDistanceOperatorOptions(Unit: Unit.Kilometers));
        double? length = await GeodeticLengthOperator.Execute(
            line, new GeodeticLengthOperatorOptions(Unit: Unit.Kilometers));

        Assert.IsNotNull(area);
        double absoluteArea = Math.Abs(area.Value);
        Assert.IsGreaterThan(12_000d, absoluteArea);
        Assert.IsLessThan(12_500d, absoluteArea);
        Assert.IsNotNull(distance);
        Assert.IsGreaterThan(111d, distance.Value);
        Assert.IsLessThan(112d, distance.Value);
        Assert.IsNotNull(length);
        Assert.IsGreaterThan(111d, length.Value);
        Assert.IsLessThan(112d, length.Value);
    }

    [TestMethod]
    public async Task TestClipOperator()
    {
        Polygon polygon = CreateSquare(0, 0, 10, 10);
        Extent clippingExtent = new(xmax: 8, xmin: 2, ymax: 8, ymin: 2,
            spatialReference: spatialReference);

        Polygon? result = await ClipOperator.Execute(polygon, clippingExtent) as Polygon;

        Assert.IsNotNull(result);
        Assert.AreEqual(2, result.Extent?.Xmin);
        Assert.AreEqual(8, result.Extent?.Xmax);
        Assert.AreEqual(2, result.Extent?.Ymin);
        Assert.AreEqual(8, result.Extent?.Ymax);
    }

    [TestMethod]
    public async Task TestCutOperator()
    {
        Polygon polygon = CreateSquare(0, 0, 10, 10);
        Polyline cutter = CreatePolyline((5, -5), (5, 15));

        IGeometryWithoutMeshUnion[]? result = await CutOperator.Execute(polygon, cutter);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.All(geometry => geometry is Polygon));
    }

    [TestMethod]
    public async Task TestDensifyOperator()
    {
        Polyline polyline = CreatePolyline((0, 0), (10, 0));

        Polyline? result = await DensifyOperator.Execute(polyline, 2) as Polyline;

        Assert.IsNotNull(result);
        Assert.HasCount(1, result.Paths);
        Assert.IsGreaterThan(polyline.Paths[0].Count, result.Paths[0].Count);
    }

    [TestMethod]
    public async Task TestDifferenceOperator()
    {
        Polygon polygon = CreateSquare(0, 0, 10, 10);
        Polygon subtractor = CreateSquare(5, 0, 15, 10);

        Polygon? result = await DifferenceOperator.Execute(polygon, subtractor) as Polygon;

        Assert.IsNotNull(result);
        Assert.AreEqual(0, result.Extent?.Xmin);
        Assert.AreEqual(5, result.Extent?.Xmax);
    }

    [TestMethod]
    public async Task TestExtendOperator()
    {
        Polyline polyline = CreatePolyline((0, 0), (5, 0));
        Polyline extender = CreatePolyline((10, -5), (10, 5));

        Polyline? result = await ExtendOperator.Execute(polyline, extender);

        Assert.IsNotNull(result);
        Assert.AreEqual(10, result.Extent?.Xmax);
        Assert.AreEqual(0, result.Extent?.Ymin);
        Assert.AreEqual(0, result.Extent?.Ymax);
    }

    [TestMethod]
    public async Task TestGeneralizeOperator()
    {
        Polyline polyline = CreatePolyline((0, 0), (2, 0.1), (4, -0.1), (6, 0.1), (8, -0.1), (10, 0));

        Polyline? result = await GeneralizeOperator.Execute(polyline, 0.5) as Polyline;

        Assert.IsNotNull(result);
        Assert.IsLessThan(polyline.Paths[0].Count, result.Paths[0].Count);
        Assert.HasCount(2, result.Paths[0]);
    }

    [TestMethod]
    public async Task TestIntersectionOperator()
    {
        Polygon left = CreateSquare(0, 0, 10, 10);
        Polygon right = CreateSquare(5, 5, 15, 15);

        Polygon? result = await IntersectionOperator.Execute(left, right) as Polygon;

        Assert.IsNotNull(result);
        Assert.AreEqual(5, result.Extent?.Xmin);
        Assert.AreEqual(10, result.Extent?.Xmax);
        Assert.AreEqual(5, result.Extent?.Ymin);
        Assert.AreEqual(10, result.Extent?.Ymax);
    }

    [TestMethod]
    public async Task TestOffsetOperator()
    {
        Polyline polyline = CreatePolyline((0, 0), (10, 0));

        Polyline? result = await OffsetOperator.Execute(polyline, 2) as Polyline;

        Assert.IsNotNull(result);
        Assert.AreEqual(2, Math.Abs(result.Extent?.Ymin ?? 0));
        Assert.AreEqual(2, Math.Abs(result.Extent?.Ymax ?? 0));
    }

    [TestMethod]
    public async Task TestReshapeOperator()
    {
        Polygon polygon = CreateSquare(0, 0, 10, 10);
        Polyline reshaper = CreatePolyline((2, 0), (2, -2), (8, -2), (8, 0));

        Polygon? result = await ReshapeOperator.Execute(polygon, reshaper) as Polygon;

        Assert.IsNotNull(result);
        Assert.AreEqual(-2, result.Extent?.Ymin);
    }

    [TestMethod]
    public async Task TestClipOperatorExecuteMany()
    {
        Polygon[] polygons = [CreateSquare(0, 0, 10, 10), CreateSquare(20, 0, 30, 10)];
        Extent clippingExtent = new(xmax: 25, xmin: 5, ymax: 8, ymin: 2, spatialReference: spatialReference);

        IGeometryWithoutMeshUnion[]? result = await ClipOperator.ExecuteMany(polygons, clippingExtent);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.AreEqual(5, result[0].Extent?.Xmin);
        Assert.AreEqual(25, result[1].Extent?.Xmax);
    }

    [TestMethod]
    public async Task TestDensifyOperatorExecuteMany()
    {
        Polyline[] polylines = [CreatePolyline((0, 0), (10, 0)), CreatePolyline((0, 5), (10, 5))];

        IGeometryWithoutMeshUnion[]? result = await DensifyOperator.ExecuteMany(polylines, 2);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.Cast<Polyline>().All(line => line.Paths[0].Count > 2));
    }

    [TestMethod]
    public async Task TestDifferenceOperatorExecuteMany()
    {
        Polygon[] polygons = [CreateSquare(0, 0, 10, 10), CreateSquare(0, 20, 10, 30)];

        IGeometryWithoutMeshUnion[]? result = await DifferenceOperator.ExecuteMany(polygons, CreateSquare(5, 0, 15, 40));

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.All(geometry => geometry.Extent?.Xmax == 5));
    }

    [TestMethod]
    public async Task TestGeneralizeOperatorExecuteMany()
    {
        Polyline[] polylines =
        [
            CreatePolyline((0, 0), (2, 0.1), (4, -0.1), (6, 0.1), (8, -0.1), (10, 0)),
            CreatePolyline((0, 5), (2, 5.1), (4, 4.9), (6, 5.1), (8, 4.9), (10, 5))
        ];

        IGeometryWithoutMeshUnion[]? result = await GeneralizeOperator.ExecuteMany(polylines, 0.5);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.Cast<Polyline>().All(line => line.Paths[0].Count == 2));
    }

    [TestMethod]
    public async Task TestIntersectionOperatorExecuteMany()
    {
        Polygon[] polygons = [CreateSquare(0, 0, 10, 10), CreateSquare(20, 0, 30, 10)];

        IGeometryWithoutMeshUnion[]? result = await IntersectionOperator.ExecuteMany(polygons, CreateSquare(5, 0, 25, 10));

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.AreEqual(5, result[0].Extent?.Xmin);
        Assert.AreEqual(25, result[1].Extent?.Xmax);
    }

    [TestMethod]
    public async Task TestOffsetOperatorExecuteMany()
    {
        Polyline[] polylines = [CreatePolyline((0, 0), (10, 0)), CreatePolyline((0, 20), (10, 20))];

        IGeometryWithoutMeshUnion[]? result = await OffsetOperator.ExecuteMany(polylines, 2);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.AreEqual(2, Math.Abs(result[0].Extent?.Ymin ?? 0));
    }

    [TestMethod]
    public async Task TestSimplifyOperatorExecuteMany()
    {
        Polygon[] polygons = [CreateSelfIntersectingPolygon(), CreateSquare(0, 0, 10, 10)];

        IGeometryWithoutMeshUnion[]? result = await SimplifyOperator.ExecuteMany(polygons);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(await SimplifyOperator.IsSimple((Geometry)result[0]));
    }

    [TestMethod]
    public async Task TestSimplifyOGCOperatorExecuteMany()
    {
        Polygon[] polygons = [CreateSelfIntersectingPolygon(), CreateSquare(0, 0, 10, 10)];

        IGeometryWithoutMeshUnion[]? result = await SimplifyOGCOperator.ExecuteMany(polygons);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(await SimplifyOGCOperator.IsSimple((Geometry)result[0]));
    }

    [TestMethod]
    public async Task TestSymmetricDifferenceOperatorExecuteMany()
    {
        Polygon[] polygons = [CreateSquare(0, 0, 10, 10), CreateSquare(0, 20, 10, 30)];

        IGeometryWithoutMeshUnion[]? result = await SymmetricDifferenceOperator.ExecuteMany(polygons, CreateSquare(5, 0, 15, 10));

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.AreEqual(15, result[0].Extent?.Xmax);
    }

    [TestMethod]
    public async Task TestSimplifyOperator()
    {
        Polygon selfIntersectingPolygon = CreateSelfIntersectingPolygon();

        Geometry? result = (Geometry?)await SimplifyOperator.Execute(selfIntersectingPolygon);

        Assert.IsNotNull(result);
        Assert.IsTrue(await SimplifyOperator.IsSimple(result));
    }

    [TestMethod]
    public async Task TestSimplifyOGCOperator()
    {
        Polygon selfIntersectingPolygon = CreateSelfIntersectingPolygon();

        Geometry? result = (Geometry?)await SimplifyOGCOperator.Execute(selfIntersectingPolygon);

        Assert.IsNotNull(result);
        Assert.IsTrue(await SimplifyOGCOperator.IsSimple(result));
    }

    [TestMethod]
    public async Task TestSymmetricDifferenceOperator()
    {
        Polygon left = CreateSquare(0, 0, 10, 10);
        Polygon right = CreateSquare(5, 0, 15, 10);

        Polygon? result = await SymmetricDifferenceOperator.Execute(left, right) as Polygon;

        Assert.IsNotNull(result);
        Assert.AreEqual(0, result.Extent?.Xmin);
        Assert.AreEqual(15, result.Extent?.Xmax);
        Assert.HasCount(2, result.Rings);
    }

    [TestMethod]
    public async Task TestUnionOperator()
    {
        Polygon left = CreateSquare(0, 0, 10, 10);
        Polygon right = CreateSquare(10, 0, 20, 10);

        Polygon? result = await UnionOperator.Execute(left, right) as Polygon;

        Assert.IsNotNull(result);
        Assert.AreEqual(0, result.Extent?.Xmin);
        Assert.AreEqual(20, result.Extent?.Xmax);
        Assert.AreEqual(0, result.Extent?.Ymin);
        Assert.AreEqual(10, result.Extent?.Ymax);
    }

    [TestMethod]
    public async Task TestMultiPartPolygonToSinglePartPolygons()
    {
        Polygon multipartPolygon = new([
            [
                new MapPoint(0, 0),
                new MapPoint(0, 10),
                new MapPoint(10, 10),
                new MapPoint(10, 0),
                new MapPoint(0, 0)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(20, 30),
                new MapPoint(30, 30),
                new MapPoint(30, 20),
                new MapPoint(20, 20)
            ],
            [
                new MapPoint(40, 40),
                new MapPoint(40, 50),
                new MapPoint(50, 50),
                new MapPoint(50, 40),
                new MapPoint(40, 40)
            ]
        ], new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([multipartPolygon]);

        Assert.IsNotNull(result);
        Assert.HasCount(3, result);
        Assert.IsTrue(result.All(g => g is Polygon));

        foreach (Polygon polygon in result.Cast<Polygon>())
        {
            Assert.HasCount(1, polygon.Rings);
        }
    }

    [TestMethod]
    public async Task TestMultiPartPolylineToSinglePartPolylines()
    {
        Polyline multipartPolyline = new([
            [
                new MapPoint(0, 0),
                new MapPoint(10, 10)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(30, 30)
            ],
            [
                new MapPoint(40, 40),
                new MapPoint(50, 50)
            ]
        ], new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([multipartPolyline]);

        Assert.IsNotNull(result);
        Assert.HasCount(3, result);
        Assert.IsTrue(result.All(g => g is Polyline));

        foreach (Polyline polyline in result.Cast<Polyline>())
        {
            Assert.HasCount(1, polyline.Paths);
        }
    }

    [TestMethod]
    public async Task TestMultiPointToSinglePoints()
    {
        Multipoint multipoint = new(points: [
            new Point(x: 0, y: 0),
            new Point(x: 10, y: 10),
            new Point(x: 20, y: 20),
            new Point(x: 30, y: 30),
            new Point(x: 40, y: 40)
        ], spatialReference: new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([multipoint]);

        Assert.IsNotNull(result);
        Assert.HasCount(5, result);
        Assert.IsTrue(result.All(g => g is Point));

        Point[] points = result.Cast<Point>().ToArray();
        Assert.AreEqual(0, points[0].X);
        Assert.AreEqual(0, points[0].Y);
        Assert.AreEqual(40, points[4].X);
        Assert.AreEqual(40, points[4].Y);
    }

    [TestMethod]
    public async Task TestSinglePartGeometriesPassThrough()
    {
        Polygon singlePartPolygon = new([
            [
                new MapPoint(0, 0),
                new MapPoint(0, 10),
                new MapPoint(10, 10),
                new MapPoint(10, 0),
                new MapPoint(0, 0)
            ]
        ], new SpatialReference(102100));

        Polyline singlePartPolyline = new([
            [
                new MapPoint(0, 0),
                new MapPoint(10, 10)
            ]
        ], new SpatialReference(102100));

        Point singlePoint = new(5, 5, spatialReference: new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany(
            [singlePartPolygon, singlePartPolyline, singlePoint]);

        Assert.IsNotNull(result);
        Assert.HasCount(3, result);
        Assert.IsInstanceOfType<Polygon>(result[0]);
        Assert.IsInstanceOfType<Polyline>(result[1]);
        Assert.IsInstanceOfType<Point>(result[2]);

        Assert.HasCount(1, ((Polygon)result[0]).Rings);
        Assert.HasCount(1, ((Polyline)result[1]).Paths);
    }

    [TestMethod]
    public async Task TestMixedGeometryTypes()
    {
        Polygon multipartPolygon = new([
            [
                new MapPoint(0, 0),
                new MapPoint(0, 10),
                new MapPoint(10, 10),
                new MapPoint(10, 0),
                new MapPoint(0, 0)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(20, 30),
                new MapPoint(30, 30),
                new MapPoint(30, 20),
                new MapPoint(20, 20)
            ]
        ], new SpatialReference(102100));

        Polyline singlePartPolyline = new([
            [
                new MapPoint(0, 0),
                new MapPoint(10, 10)
            ]
        ], new SpatialReference(102100));

        Multipoint multipoint = new(points: [
            new Point(x: 0, y: 0),
            new Point(x: 10, y: 10)
        ], spatialReference: new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany(
            [multipartPolygon, singlePartPolyline, multipoint]);

        Assert.IsNotNull(result);
        // 2 polygons from multipart, 1 polyline, 2 points from multipoint = 5 total
        Assert.HasCount(5, result);
    }

    [TestMethod]
    public async Task TestSimplifyPolygonsTrue()
    {
        Polygon complexPolygon = new([
            [
                new MapPoint(0, 0),
                new MapPoint(10, 0),
                new MapPoint(10, 10),
                new MapPoint(0, 10),
                new MapPoint(0, 0)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(30, 20),
                new MapPoint(30, 30),
                new MapPoint(20, 30),
                new MapPoint(20, 20)
            ]
        ], new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany(
            [complexPolygon], simplifyPolygons: true);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.All(g => g is Polygon));
    }

    [TestMethod]
    public async Task TestSimplifyPolygonsFalse()
    {
        Polygon polygon = new([
            [
                new MapPoint(0, 0),
                new MapPoint(10, 0),
                new MapPoint(10, 10),
                new MapPoint(0, 10),
                new MapPoint(0, 0)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(30, 20),
                new MapPoint(30, 30),
                new MapPoint(20, 30),
                new MapPoint(20, 20)
            ]
        ], new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany(
            [polygon], simplifyPolygons: false);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.All(g => g is Polygon));
    }

    [TestMethod]
    public async Task TestEmptyGeometryCollection()
    {
        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([]);

        Assert.IsNotNull(result);
        Assert.IsEmpty(result);
    }

    [TestMethod]
    public async Task TestComplexMultiPartPolygonWithHoles()
    {
        Polygon complexPolygon = new([
            // Outer ring of first part
            [
                new MapPoint(0, 0),
                new MapPoint(0, 20),
                new MapPoint(20, 20),
                new MapPoint(20, 0),
                new MapPoint(0, 0)
            ],
            // Hole in first part
            [
                new MapPoint(5, 5),
                new MapPoint(5, 15),
                new MapPoint(15, 15),
                new MapPoint(15, 5),
                new MapPoint(5, 5)
            ],
            // Second separate part
            [
                new MapPoint(30, 30),
                new MapPoint(30, 40),
                new MapPoint(40, 40),
                new MapPoint(40, 30),
                new MapPoint(30, 30)
            ]
        ], new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([complexPolygon]);

        Assert.IsNotNull(result);
        Assert.IsGreaterThanOrEqualTo(1, result.Length);
        Assert.IsTrue(result.All(g => g is Polygon));
    }

    [TestMethod]
    public async Task TestMultipleMultiPartGeometries()
    {
        Polygon multipartPolygon1 = new([
            [
                new MapPoint(0, 0),
                new MapPoint(0, 10),
                new MapPoint(10, 10),
                new MapPoint(10, 0),
                new MapPoint(0, 0)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(20, 30),
                new MapPoint(30, 30),
                new MapPoint(30, 20),
                new MapPoint(20, 20)
            ]
        ], new SpatialReference(102100));

        Polygon multipartPolygon2 = new([
            [
                new MapPoint(100, 100),
                new MapPoint(100, 110),
                new MapPoint(110, 110),
                new MapPoint(110, 100),
                new MapPoint(100, 100)
            ],
            [
                new MapPoint(120, 120),
                new MapPoint(120, 130),
                new MapPoint(130, 130),
                new MapPoint(130, 120),
                new MapPoint(120, 120)
            ]
        ], new SpatialReference(102100));

        Polyline multipartPolyline = new([
            [
                new MapPoint(0, 0),
                new MapPoint(10, 10)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(30, 30)
            ]
        ], new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany(
            [multipartPolygon1, multipartPolygon2, multipartPolyline]);

        Assert.IsNotNull(result);
        // 2 + 2 + 2 = 6 single part geometries
        Assert.HasCount(6, result);
    }

    [TestMethod]
    public async Task TestLargeMultipointGeometry()
    {
        List<Point> points = [];
        for (int i = 0; i < 100; i++)
        {
            points.Add(new Point(x: i, y: i));
        }

        Multipoint multipoint = new(points: points, spatialReference: new SpatialReference(102100));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([multipoint]);

        Assert.IsNotNull(result);
        Assert.HasCount(100, result);
        Assert.IsTrue(result.All(g => g is Point));
    }

    [TestMethod]
    public async Task TestGeographicCoordinateSystem()
    {
        Polygon multipartPolygon = new([
            [
                new MapPoint(-122.5, 37.7),
                new MapPoint(-122.4, 37.7),
                new MapPoint(-122.4, 37.8),
                new MapPoint(-122.5, 37.8),
                new MapPoint(-122.5, 37.7)
            ],
            [
                new MapPoint(-122.3, 37.9),
                new MapPoint(-122.2, 37.9),
                new MapPoint(-122.2, 38.0),
                new MapPoint(-122.3, 38.0),
                new MapPoint(-122.3, 37.9)
            ]
        ], new SpatialReference(4326));

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([multipartPolygon]);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.All(g => g is Polygon));

        foreach (Polygon polygon in result.Cast<Polygon>())
        {
            Assert.IsNotNull(polygon.SpatialReference);
            Assert.AreEqual(4326, polygon.SpatialReference.Wkid);
        }
    }

    [TestMethod]
    public async Task TestPreserveSpatialReference()
    {
        SpatialReference sr = new(102100);

        Polygon multipartPolygon = new([
            [
                new MapPoint(0, 0),
                new MapPoint(0, 10),
                new MapPoint(10, 10),
                new MapPoint(10, 0),
                new MapPoint(0, 0)
            ],
            [
                new MapPoint(20, 20),
                new MapPoint(20, 30),
                new MapPoint(30, 30),
                new MapPoint(30, 20),
                new MapPoint(20, 20)
            ]
        ], sr);

        IGeometryWithoutMeshUnion[]? result = await MultiPartToSinglePartOperator.ExecuteMany([multipartPolygon]);

        Assert.IsNotNull(result);
        foreach (Geometry geometry in result)
        {
            Assert.IsNotNull(geometry.SpatialReference);
            Assert.AreEqual(102100, geometry.SpatialReference.Wkid);
        }
    }

    [TestMethod]
    public async Task TestAlphaShapeEnclosesPointCloud()
    {
        Multipoint cloud = CreatePointCloud();

        ExecuteResult? result = await AlphaShapeOperator.Execute(cloud, -1);

        Assert.IsNotNull(result);
        Assert.IsNotNull(result.AlphaShape);
        Assert.IsNotEmpty(result.AlphaShape.Rings);
        Assert.IsGreaterThan(0d, result.CalculatedAlpha);
        MapPoint[] vertices = result.AlphaShape.Rings.SelectMany(ring => ring).ToArray();
        Assert.IsTrue(vertices.All(v => v[0] >= -0.001 && v[0] <= 10.001 && v[1] >= -0.001 && v[1] <= 10.001));
    }

    [TestMethod]
    public async Task TestAlphaShapeManyMergeFlagControlsPolygonCount()
    {
        Multipoint west = CreatePointCloud();
        Multipoint east = new(points: [
            new Point(x: 20, y: 0), new Point(x: 30, y: 0), new Point(x: 30, y: 10),
            new Point(x: 20, y: 10), new Point(x: 25, y: 5)
        ], spatialReference: spatialReference);

        Polygon[]? merged = await AlphaShapeOperator.ExecuteMany([west, east], -1, merge: true);
        Polygon[]? separate = await AlphaShapeOperator.ExecuteMany([west, east], -1, merge: false);

        Assert.IsNotNull(merged);
        Assert.IsNotNull(separate);
        Assert.HasCount(1, merged);
        Assert.HasCount(2, separate);
    }

    [TestMethod]
    public async Task TestAutoCompleteFillsGapBetweenPolygons()
    {
        Polygon left = CreateSquare(0, 0, 10, 10);
        Polygon right = CreateSquare(20, 0, 30, 10);
        Polyline bottom = CreatePolyline((10, 0), (20, 0));
        Polyline top = CreatePolyline((10, 10), (20, 10));

        Polygon[]? result = await AutoCompleteOperator.Execute([left, right], [bottom, top]);

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        MapPoint[] vertices = result[0].Rings.SelectMany(ring => ring).ToArray();
        Assert.IsTrue(vertices.All(v => v[0] >= 9.999 && v[0] <= 20.001));
        Assert.IsTrue(vertices.All(v => v[1] >= -0.001 && v[1] <= 10.001));
    }

    [TestMethod]
    public async Task TestGeodesicProximityNearestCoordinate()
    {
        await GeodesicProximityOperator.Load();
        Assert.IsTrue(await GeodesicProximityOperator.IsLoaded());
        Polyline line = CreateGeographicLine();
        Point point = new(x: 5, y: 1, spatialReference: new SpatialReference(4326));

        ProximityResult? result = await GeodesicProximityOperator.GetNearestCoordinate(line, point);

        Assert.IsNotNull(result);
        Assert.IsFalse(result.IsEmpty);
        Assert.AreEqual(5d, result.Coordinate.X!.Value, 0.1);
        Assert.AreEqual(0d, result.Coordinate.Y!.Value, 0.1);
        // one degree of latitude is about 111 km
        Assert.AreEqual(111_000d, result.Distance, 3_000d);
    }

    [TestMethod]
    public async Task TestGeodesicProximityNearestVertex()
    {
        await GeodesicProximityOperator.Load();
        Polyline line = CreateGeographicLine();
        Point point = new(x: 1, y: 1, spatialReference: new SpatialReference(4326));

        ProximityResult? result = await GeodesicProximityOperator.GetNearestVertex(line, point);

        Assert.IsNotNull(result);
        Assert.AreEqual(0, result.VertexIndex);
        Assert.AreEqual(0d, result.Coordinate.X!.Value, 0.001);
    }

    [TestMethod]
    public async Task TestGeodesicProximityNearestVerticesWithinRadius()
    {
        await GeodesicProximityOperator.Load();
        Polyline line = CreateGeographicLine();
        Point point = new(x: 1, y: 1, spatialReference: new SpatialReference(4326));

        // the vertex at (0,0) is about 157 km away; the vertex at (10,0) is about 1,000 km away
        ProximityResult[]? result = await GeodesicProximityOperator.GetNearestVertices(line, point, 300_000, 5);

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        Assert.AreEqual(0, result[0].VertexIndex);
    }

    [TestMethod]
    public async Task TestGeodeticDensifyAddsVertices()
    {
        await GeodeticDensifyOperator.Load();
        Polyline line = CreateGeographicLine();

        Geometry? result = (Geometry?)await GeodeticDensifyOperator.Execute(line, 200_000);

        Assert.IsInstanceOfType<Polyline>(result);
        Assert.IsGreaterThan(2, ((Polyline)result).Paths[0].Count);
    }

    [TestMethod]
    public async Task TestGeodeticDensifyManyAddsVertices()
    {
        await GeodeticDensifyOperator.Load();
        Polyline line = CreateGeographicLine();

        IGeometryWithoutMeshUnion[]? result = await GeodeticDensifyOperator.ExecuteMany([line, line], 200_000);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        Assert.IsTrue(result.All(g => g is Polyline p && p.Paths[0].Count > 2));
    }

    [TestMethod]
    public async Task TestGeodeticUtilsCalculatesDistanceAndAzimuth()
    {
        await GeodeticUtilsOperator.Load();
        Assert.IsTrue(await GeodeticUtilsOperator.IsLoaded());
        Point origin = new(x: 0, y: 0, spatialReference: new SpatialReference(4326));
        Point north = new(x: 0, y: 1, spatialReference: new SpatialReference(4326));

        CalculateDistanceAndAzimuthResult? result =
            await GeodeticUtilsOperator.CalculateDistanceAndAzimuth(origin, north);

        Assert.IsNotNull(result);
        // one degree of latitude is about 111 km, due north
        Assert.AreEqual(111_000d, result.Distance, 1_500d);
        Assert.AreEqual(0d, result.Azimuth12 % 360d, 0.01);
        Assert.AreEqual(180d, result.Azimuth21, 0.01);
    }

    [TestMethod]
    public async Task TestGeodeticUtilsFindsPointFromDistanceAndAzimuth()
    {
        await GeodeticUtilsOperator.Load();
        Point origin = new(x: 0, y: 0, spatialReference: new SpatialReference(4326));

        // due east along the equator for about 111 km is about one degree of longitude
        Point? result = await GeodeticUtilsOperator.PointFromDistance(origin, 111_320, 90);

        Assert.IsNotNull(result);
        Assert.AreEqual(1d, result.X!.Value, 0.01);
        Assert.AreEqual(0d, result.Y!.Value, 0.01);
    }

    [TestMethod]
    public async Task TestIntegrateInsertsVertexAtIntersection()
    {
        Polyline rising = CreatePolyline((0, 0), (10, 10));
        Polyline falling = CreatePolyline((0, 10), (10, 0));

        IGeometryWithoutMeshUnion[]? result = await IntegrateOperator.ExecuteMany([rising, falling]);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
        foreach (Geometry geometry in result)
        {
            Assert.IsInstanceOfType<Polyline>(geometry);
            MapPoint[] path = ((Polyline)geometry).Paths[0].ToArray();
            Assert.HasCount(3, path);
            Assert.IsTrue(path.Any(v => Math.Abs(v[0] - 5) < 0.001 && Math.Abs(v[1] - 5) < 0.001));
        }
    }

    [TestMethod]
    public async Task TestIsNearWithinAndBeyondDistance()
    {
        Point origin = new(x: 0, y: 0, spatialReference: spatialReference);
        Point target = new(x: 3, y: 4, spatialReference: spatialReference);

        Assert.IsTrue(await IsNearOperator.Execute(origin, target, 5.1));
        Assert.IsFalse(await IsNearOperator.Execute(origin, target, 4.9));
    }

    [TestMethod]
    public async Task TestIsNearHonorsLengthUnit()
    {
        Point origin = new(x: 0, y: 0, spatialReference: spatialReference);
        Point target = new(x: 3, y: 4, spatialReference: spatialReference);

        Assert.IsTrue(await IsNearOperator.Execute(origin, target, 0.006, Unit.Kilometers));
        Assert.IsFalse(await IsNearOperator.Execute(origin, target, 0.004, Unit.Kilometers));
    }

    [TestMethod]
    public async Task TestLinesToPolygonsBuildsPolygonFromClosedLines()
    {
        Polyline bottom = CreatePolyline((0, 0), (10, 0), (10, 10));
        Polyline top = CreatePolyline((10, 10), (0, 10), (0, 0));

        Polygon[]? result = await LinesToPolygonsOperator.ExecuteMany([bottom, top]);

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        MapPoint[] vertices = result[0].Rings.SelectMany(ring => ring).ToArray();
        Assert.IsTrue(vertices.Any(v => Math.Abs(v[0]) < 0.001 && Math.Abs(v[1]) < 0.001));
        Assert.IsTrue(vertices.Any(v => Math.Abs(v[0] - 10) < 0.001 && Math.Abs(v[1] - 10) < 0.001));
    }

    [TestMethod]
    public async Task TestLocateBetweenClipsPolylineByMeasure()
    {
        // M runs 0..100 along a 100-unit line, so M 25..75 is x 25..75
        Polyline measured = new([[new MapPoint(0, 0, 0), new MapPoint(100, 0, 100)]], spatialReference,
            hasM: true);

        IGeometryWithoutMeshUnion[]? result = await LocateBetweenOperator.ExecuteMany([measured], 25, 75);

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        Assert.IsInstanceOfType<Polyline>(result[0]);
        MapPoint[] vertices = ((Polyline)result[0]).Paths.SelectMany(path => path).ToArray();
        Assert.IsTrue(vertices.Any(v => Math.Abs(v[0] - 25) < 0.001));
        Assert.IsTrue(vertices.Any(v => Math.Abs(v[0] - 75) < 0.001));
    }

    [TestMethod]
    public async Task TestPolygonOverlaySplitsOverlappingPolygons()
    {
        Polygon first = CreateSquare(0, 0, 10, 10);
        Polygon second = CreateSquare(5, 5, 15, 15);
        ExecuteManyResult? result = await PolygonOverlayOperator.ExecuteMany([first, second]);

        Assert.IsNotNull(result);
        Assert.HasCount(3, result.Results);
        Assert.HasCount(3, result.Ids);
        CollectionAssert.AreEquivalent(new[] { "0", "0,1", "1" },
            result.Ids.Select(ids => string.Join(",", ids.OrderBy(id => id))).ToArray());
    }

    [TestMethod]
    public async Task TestPolygonSlicerFindsEqualAreaSlices()
    {
        double[]? result = await PolygonSlicerOperator.FindSlicesByArea(CreateSquare(0, 0, 10, 10), 2, 0);

        Assert.IsNotNull(result);
        Assert.HasCount(1, result);
        Assert.AreEqual(5d, result[0], 0.01);
    }

    [TestMethod]
    public async Task TestPolygonSlicerSlicesIntoStrips()
    {
        Polygon[]? result = await PolygonSlicerOperator.SliceIntoStrips(CreateSquare(0, 0, 10, 10), [5]);

        Assert.IsNotNull(result);
        Assert.HasCount(2, result);
    }

    [TestMethod]
    public async Task TestPolygonSlicerRecursivelySlicesEqualArea()
    {
        Polygon[]? result = await PolygonSlicerOperator.RecursiveSliceEqualArea(CreateSquare(0, 0, 10, 10), 4);

        Assert.IsNotNull(result);
        Assert.HasCount(4, result);
    }

    [TestMethod]
    public async Task TestProximityNearestCoordinate()
    {
        Polyline line = CreatePolyline((0, 0), (10, 0));
        Point point = new(x: 3, y: 4, spatialReference: spatialReference);

        ProximityResult? result = await ProximityOperator.GetNearestCoordinate(line, point);

        Assert.IsNotNull(result);
        Assert.IsFalse(result.IsEmpty);
        Assert.AreEqual(3d, result.Coordinate.X!.Value, 0.001);
        Assert.AreEqual(0d, result.Coordinate.Y!.Value, 0.001);
        Assert.AreEqual(4d, result.Distance, 0.001);
    }

    [TestMethod]
    public async Task TestProximityNearestCoordinateReportsSide()
    {
        Polyline line = CreatePolyline((0, 0), (10, 0));
        Point point = new(x: 3, y: -4, spatialReference: spatialReference);

        ProximityResult? result = await ProximityOperator.GetNearestCoordinate(line, point,
            new ProximityOperatorGetNearestCoordinateOptions(null, CalculateLeftRightSide: true));

        Assert.IsNotNull(result);
        Assert.IsNotNull(result.IsRightSide);
        // travelling +x, a point below the line is on the right
        Assert.IsTrue(result.IsRightSide.Value);
    }

    [TestMethod]
    public async Task TestProximityNearestVertex()
    {
        Polyline line = CreatePolyline((0, 0), (10, 0));
        Point point = new(x: 3, y: 4, spatialReference: spatialReference);

        ProximityResult? result = await ProximityOperator.GetNearestVertex(line, point);

        Assert.IsNotNull(result);
        Assert.AreEqual(0, result.VertexIndex);
        Assert.AreEqual(5d, result.Distance, 0.001);
    }

    [TestMethod]
    public async Task TestProximityNearestVerticesWithinRadius()
    {
        Polyline line = CreatePolyline((0, 0), (10, 0));
        Point point = new(x: 3, y: 4, spatialReference: spatialReference);

        // the vertex at (0,0) is 5 away; the vertex at (10,0) is about 8.06 away
        ProximityResult[]? result = await ProximityOperator.GetNearestVertices(line, point, 6, 5);

        Assert.IsNotNull(result);
        // the operator pads the result up to the requested count with empty entries
        ProximityResult[] found = result.Where(r => r is { IsEmpty: false }).ToArray();
        Assert.HasCount(1, found);
        Assert.AreEqual(0, found[0].VertexIndex);
    }

    private static Multipoint CreatePointCloud()
    {
        return new Multipoint(points: [
            new Point(x: 0, y: 0), new Point(x: 10, y: 0), new Point(x: 10, y: 10),
            new Point(x: 0, y: 10), new Point(x: 5, y: 5)
        ], spatialReference: spatialReference);
    }

    private static Polyline CreateGeographicLine()
    {
        return new Polyline([[new MapPoint(0, 0), new MapPoint(10, 0)]], new SpatialReference(4326));
    }

    private static Polygon CreateSquare(double minX, double minY, double maxX, double maxY)
    {
        return new Polygon([[
            new MapPoint(minX, minY),
            new MapPoint(minX, maxY),
            new MapPoint(maxX, maxY),
            new MapPoint(maxX, minY),
            new MapPoint(minX, minY)
        ]], spatialReference);
    }

    private static Polygon CreateSquare(SpatialReference spatialReference, double size = 10)
    {
        return new Polygon([
            [
                new MapPoint(0, 0),
                new MapPoint(0, size),
                new MapPoint(size, size),
                new MapPoint(size, 0),
                new MapPoint(0, 0)
            ]
        ], spatialReference);
    }

    private static Polyline CreateThreeFourFiveLine(SpatialReference spatialReference)
    {
        return new Polyline([
            [
                new MapPoint(0, 0),
                new MapPoint(3, 4)
            ]
        ], spatialReference);
    }

    private static void AssertBuffer(Polygon? polygon, int expectedWkid, double minimumX, double maximumX)
    {
        Assert.IsNotNull(polygon);
        Assert.IsNotEmpty(polygon.Rings);
        Assert.IsNotNull(polygon.SpatialReference);
        Assert.AreEqual(expectedWkid, polygon.SpatialReference.Wkid);

        MapPoint[] vertices = polygon.Rings.SelectMany(ring => ring).ToArray();
        Assert.IsNotEmpty(vertices);
        Assert.IsTrue(vertices.Any(vertex => vertex[0] <= minimumX));
        Assert.IsTrue(vertices.Any(vertex => vertex[0] >= maximumX));
    }

    private static readonly SpatialReference spatialReference = new(102100);

    private static Polygon CreateSelfIntersectingPolygon()
    {
        return new Polygon([[
            new MapPoint(0, 0),
            new MapPoint(10, 10),
            new MapPoint(0, 10),
            new MapPoint(10, 0),
            new MapPoint(0, 0)
        ]], spatialReference);
    }

    private static Polyline CreatePolyline(params (double X, double Y)[] coordinates)
    {
        return new Polyline([coordinates.Select(point => new MapPoint(point.X, point.Y)).ToArray()],
            spatialReference);
    }
}
