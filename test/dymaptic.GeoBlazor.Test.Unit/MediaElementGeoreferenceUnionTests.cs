using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Linq;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers the three-arm <see cref="IMediaElementBaseGeoreference" /> union
///     (<see cref="ExtentAndRotationGeoreference" />, <see cref="CornersGeoreference" />,
///     <see cref="ControlPointsGeoreference" />) that positions an image or video element on a MediaLayer.
///     Two failure modes are guarded here. First, resolution: real ArcGIS JSON carries a <c>type</c>
///     discriminator, while GeoBlazor's own <c>buildDotNet*</c> builders emit the property shape with no
///     discriminator, and both paths must land on the same arm. Second, fidelity: all three arms share one
///     <see cref="MediaElementBaseGeoreferenceSerializationRecord" /> protobuf message, so an arm that forgets
///     to stamp its discriminator - or drops its own fields - silently degrades into a different arm or into
///     nothing on the way back through <c>FromSerializationRecord()</c>.
///     That is exactly what the previous single flattened <c>MediaElementBaseGeoreference</c> record did: it
///     carried only two strings and lost corners and control points entirely.
/// </summary>
[TestClass]
public sealed class MediaElementGeoreferenceUnionTests
{
    /// <summary>
    ///     Guard: <c>MultiTypeConverter</c> short-circuits to the single candidate when only one
    ///     concrete implementer is discoverable, which would make every resolution assertion below pass
    ///     vacuously. It also confirms all three arms are reachable through the Pro assembly at all, which is
    ///     what the reflection-based rehydration in Core depends on.
    /// </summary>
    [TestMethod]
    public void AllThreeGeoreferenceArmsAreCandidates()
    {
        Type[] implementers =
        [
            .. GeoBlazorMetaData.GeoblazorTypes
                .Where(t => typeof(IMediaElementBaseGeoreference).IsAssignableFrom(t)
                    && t is { IsClass: true, IsAbstract: false })
        ];

        Assert.HasCount(3, implementers,
            $"Expected the three georeference arms to be discoverable, found {implementers.Length}: {string.Join(", ", implementers.Select(t => t.Name))}.");
        Assert.IsTrue(implementers.Contains(typeof(ExtentAndRotationGeoreference)));
        Assert.IsTrue(implementers.Contains(typeof(CornersGeoreference)));
        Assert.IsTrue(implementers.Contains(typeof(ControlPointsGeoreference)));
    }

    /// <summary>
    ///     Guard: the discriminators must be distinct constants, otherwise every protobuf round trip below could
    ///     resolve to the same arm and still "pass".
    /// </summary>
    [TestMethod]
    public void EachArmDeclaresItsOwnArcGisDiscriminator()
    {
        Assert.AreEqual("extent-and-rotation", new ExtentAndRotationGeoreference().Type);
        Assert.AreEqual("corners", new CornersGeoreference().Type);
        Assert.AreEqual("control-points", new ControlPointsGeoreference().Type);
    }

    /// <summary>
    ///     Real ArcGIS JSON for a georeference always carries the <c>type</c> discriminator.
    /// </summary>
    [TestMethod]
    [DataRow("extent-and-rotation", ExtentAndRotationJson, typeof(ExtentAndRotationGeoreference))]
    [DataRow("corners", CornersJson, typeof(CornersGeoreference))]
    [DataRow("control-points", ControlPointsJson, typeof(ControlPointsGeoreference))]
    public void ArmResolvesFromTypeDiscriminator(string typeValue, string bodyJson, Type expectedType)
    {
        IMediaElementBaseGeoreference? georeference = Deserialize($$"""
            {
                "type": "{{typeValue}}",
                {{bodyJson}}
            }
            """);

        Assert.IsNotNull(georeference, $"'{typeValue}' deserialization returned null.");
        Assert.IsInstanceOfType(georeference, expectedType,
            $"'{typeValue}' resolved to {georeference.GetType().Name} instead of {expectedType.Name}.");
    }

    /// <summary>
    ///     GeoBlazor's own JS builders never write a <c>type</c> field, so a round-tripped georeference is
    ///     identified purely by which properties it carries.
    /// </summary>
    [TestMethod]
    [DataRow(ExtentAndRotationJson, typeof(ExtentAndRotationGeoreference))]
    [DataRow(CornersJson, typeof(CornersGeoreference))]
    [DataRow(ControlPointsJson, typeof(ControlPointsGeoreference))]
    public void ArmResolvesFromPropertyShapeWithoutTypeDiscriminator(string bodyJson, Type expectedType)
    {
        IMediaElementBaseGeoreference? georeference = Deserialize($$"""
            {
                {{bodyJson}}
            }
            """);

        Assert.IsNotNull(georeference, $"Deserialization of {expectedType.Name}'s builder shape returned null.");
        Assert.IsInstanceOfType(georeference, expectedType,
            $"Builder shape resolved to {georeference.GetType().Name} instead of {expectedType.Name}.");
    }

    [TestMethod]
    public void ExtentAndRotationSurvivesProtobufRoundTrip()
    {
        var original = new ExtentAndRotationGeoreference(42.5,
            new Extent(xmax: 30, xmin: -10, ymax: 40, ymin: -20));

        MediaElementBaseGeoreferenceSerializationRecord record = ToProtobuf(original);
        Assert.AreEqual("extent-and-rotation", record.Type);

        var restored = record.FromSerializationRecord() as ExtentAndRotationGeoreference;

        Assert.IsNotNull(restored, "extent-and-rotation did not rehydrate to ExtentAndRotationGeoreference.");
        Assert.AreEqual(42.5, restored!.Rotation!.Value);
        Assert.IsNotNull(restored.Extent, "The extent was dropped by the round trip.");
        Assert.AreEqual(30d, restored.Extent!.Xmax);
        Assert.AreEqual(-10d, restored.Extent.Xmin);
        Assert.AreEqual(40d, restored.Extent.Ymax);
        Assert.AreEqual(-20d, restored.Extent.Ymin);
    }

    [TestMethod]
    public void CornersSurvivesProtobufRoundTrip()
    {
        // Deliberately asymmetric coordinates so a swapped corner cannot pass.
        var original = new CornersGeoreference(new Point(x: -1, y: -2),
            new Point(x: 3, y: -4),
            new Point(x: -5, y: 6),
            new Point(x: 7, y: 8));

        MediaElementBaseGeoreferenceSerializationRecord record = ToProtobuf(original);
        Assert.AreEqual("corners", record.Type);

        var restored = record.FromSerializationRecord() as CornersGeoreference;

        Assert.IsNotNull(restored, "corners did not rehydrate to CornersGeoreference.");
        AssertPoint(restored!.BottomLeft, -1, -2, nameof(CornersGeoreference.BottomLeft));
        AssertPoint(restored.BottomRight, 3, -4, nameof(CornersGeoreference.BottomRight));
        AssertPoint(restored.TopLeft, -5, 6, nameof(CornersGeoreference.TopLeft));
        AssertPoint(restored.TopRight, 7, 8, nameof(CornersGeoreference.TopRight));
    }

    [TestMethod]
    public void ControlPointsSurvivesProtobufRoundTrip()
    {
        var original = new ControlPointsGeoreference(480, 640,
        [
            new ControlPoint(new Point(x: 10, y: 20), new SourcePoint(1, 2)),
            new ControlPoint(new Point(x: 30, y: 40), new SourcePoint(3, 4))
        ]);

        MediaElementBaseGeoreferenceSerializationRecord record = ToProtobuf(original);
        Assert.AreEqual("control-points", record.Type);

        var restored = record.FromSerializationRecord() as ControlPointsGeoreference;

        Assert.IsNotNull(restored, "control-points did not rehydrate to ControlPointsGeoreference.");
        Assert.AreEqual(480, restored!.Height!.Value);
        Assert.AreEqual(640, restored.Width!.Value);
        Assert.IsNotNull(restored.ControlPoints, "The control points were dropped by the round trip.");

        ControlPoint[] controlPoints = [.. restored.ControlPoints!];
        Assert.HasCount(2, controlPoints);
        AssertPoint(controlPoints[0].MapPoint, 10, 20, "controlPoints[0].MapPoint");
        Assert.AreEqual(1d, controlPoints[0].SourcePoint!.X);
        Assert.AreEqual(2d, controlPoints[0].SourcePoint!.Y);
        AssertPoint(controlPoints[1].MapPoint, 30, 40, "controlPoints[1].MapPoint");
        Assert.AreEqual(3d, controlPoints[1].SourcePoint!.X);
        Assert.AreEqual(4d, controlPoints[1].SourcePoint!.Y);
    }

    /// <summary>
    ///     A control point's source point is a pixel in the georeferenced image, not a view coordinate. ArcGIS 5.x
    ///     types it as <c>ScreenPoint</c>, so the generator emitted <c>ScreenPoint?</c> until a custom rule pinned it
    ///     back to <see cref="SourcePoint" />. Checked by reflection so it compiles against either API.
    /// </summary>
    [TestMethod]
    public void ControlPointSourcePointIsTypedSourcePoint()
    {
        Type? parameterType = typeof(ControlPoint).GetConstructors()
            .SelectMany(c => c.GetParameters())
            .FirstOrDefault(p => p.Name == nameof(ControlPoint.SourcePoint))?
            .ParameterType;

        Assert.AreEqual(typeof(SourcePoint), parameterType);
        Assert.AreEqual(typeof(SourcePoint),
            typeof(ControlPoint).GetProperty(nameof(ControlPoint.SourcePoint))!.PropertyType);
    }

    /// <summary>
    ///     The three arms all serialize into the same message, so the arm-specific fields must not bleed across.
    ///     A corners georeference that also filled in Extent/Rotation would still round trip "correctly" while
    ///     sending garbage over the wire.
    /// </summary>
    [TestMethod]
    public void EachArmPopulatesOnlyItsOwnWireFields()
    {
        MediaElementBaseGeoreferenceSerializationRecord extentAndRotation =
            ToProtobuf(new ExtentAndRotationGeoreference(15, new Extent(1, 0, 1, 0)));
        Assert.IsNull(extentAndRotation.BottomLeft);
        Assert.IsNull(extentAndRotation.ControlPoints);
        Assert.IsNull(extentAndRotation.Width);
        Assert.IsNull(extentAndRotation.Height);

        MediaElementBaseGeoreferenceSerializationRecord corners =
            ToProtobuf(new CornersGeoreference(new Point(x: 0, y: 0), new Point(x: 1, y: 0),
                new Point(x: 0, y: 1), new Point(x: 1, y: 1)));
        Assert.IsNull(corners.Extent);
        Assert.IsNull(corners.Rotation);
        Assert.IsNull(corners.ControlPoints);

        MediaElementBaseGeoreferenceSerializationRecord controlPoints =
            ToProtobuf(new ControlPointsGeoreference(2, 2,
                [new ControlPoint(new Point(x: 0, y: 0), new SourcePoint(0, 0))]));
        Assert.IsNull(controlPoints.Extent);
        Assert.IsNull(controlPoints.Rotation);
        Assert.IsNull(controlPoints.TopRight);
    }

    private static MediaElementBaseGeoreferenceSerializationRecord ToProtobuf(IMediaElementBaseGeoreference arm)
    {
        return ((IProtobufSerializable<MediaElementBaseGeoreferenceSerializationRecord>)arm).ToProtobuf();
    }

    private static void AssertPoint(Point? point, double x, double y, string label)
    {
        Assert.IsNotNull(point, $"{label} was dropped by the round trip.");
        Assert.AreEqual(x, point!.X!.Value, $"{label} lost its X coordinate.");
        Assert.AreEqual(y, point.Y!.Value, $"{label} lost its Y coordinate.");
    }

    // Mirrors GeoBlazorSerialization.JsonSerializerOptions (camelCase JSON, case-insensitive matching);
    // MultiTypeConverter propagates these options to the nested arm deserialization.
    private static IMediaElementBaseGeoreference? Deserialize(string json)
    {
        var options = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            PropertyNameCaseInsensitive = true
        };

        // The [JsonConverter(MultiTypeConverter<IMediaElementBaseGeoreference>)] attribute on the interface
        // applies automatically.
        return JsonSerializer.Deserialize<IMediaElementBaseGeoreference>(json, options);
    }

    private const string ExtentAndRotationJson =
        """
        "extent": { "xmin": -10, "ymin": -20, "xmax": 30, "ymax": 40 },
        "rotation": 42.5
        """;
    private const string CornersJson =
        """
        "bottomLeft": { "x": -1, "y": -2 },
        "bottomRight": { "x": 3, "y": -4 },
        "topLeft": { "x": -5, "y": 6 },
        "topRight": { "x": 7, "y": 8 }
        """;
    private const string ControlPointsJson =
        """
        "controlPoints": [ { "mapPoint": { "x": 10, "y": 20 }, "sourcePoint": { "x": 1, "y": 2 } } ],
        "width": 640,
        "height": 480
        """;
}