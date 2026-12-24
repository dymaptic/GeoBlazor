using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Regression tests for GeoBlazor issue #1067. <c>Graphic.SetGeometry(circle)</c> threw
///     <c>TypeError: Cannot read properties of undefined (reading 'hasOwnProperty')</c> from the JavaScript ring
///     builder, because a circle's serialization record always carried an empty rings array and the builder
///     read the first element of it.
/// </summary>
/// <remarks>
///     A circle's shape is its center and radius. It has no rings of its own until ArcGIS tessellates it, so
///     the record has to leave rings absent rather than send <c>[]</c>, and a record that arrives without rings
///     still has to read back as a <see cref="Circle" /> instead of a null geometry.
/// </remarks>
[TestClass]
public class CircleGeometrySerializationTests
{
    [TestMethod]
    public void UntessellatedCircleRecordCarriesNoRings()
    {
        Circle circle = new(new Point(x: 0, y: 0), 100);

        GeometrySerializationRecord record = circle.ToProtobuf();

        Assert.IsNull(record.Rings,
            "A circle that ArcGIS has not tessellated must send no rings, because an empty array reaches " +
            "buildJsPathsOrRings and is read as a path list.");
    }

    [TestMethod]
    public void UntessellatedCircleRoundTripsThroughSerializationRecord()
    {
        Circle circle = new(new Point(x: 10, y: 20), 500);

        IProtobufSerializable? decoded = circle.ToProtobuf().FromSerializationRecord();

        Circle result = Assert.IsInstanceOfType<Circle>(decoded,
            "A circle record with center and radius but no rings must still decode to a Circle.");
        Assert.IsNotNull(result.Center);
        Assert.AreEqual(10, result.Center.X);
        Assert.AreEqual(20, result.Center.Y);
        Assert.AreEqual(500, result.Radius);
        Assert.IsEmpty(result.Rings);
    }

    [TestMethod]
    public void TessellatedCircleRecordKeepsItsRings()
    {
        Circle circle = new(new Point(x: 0, y: 0), 100, rings:
        [
            new MapPath(new MapPoint(0, 0), new MapPoint(0, 10), new MapPoint(10, 10),
                new MapPoint(0, 0))
        ]);

        GeometrySerializationRecord record = circle.ToProtobuf();

        Assert.IsNotNull(record.Rings);
        Assert.HasCount(1, record.Rings);
        Assert.IsInstanceOfType<Circle>(record.FromSerializationRecord());
    }
}
