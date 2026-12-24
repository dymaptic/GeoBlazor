using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Regression tests for the Multipoint decode defect: no geometry operator could return a
///     <see cref="Multipoint" /> to .NET, which left
///     <c>GeometryAnalysisOperatorTests.TestBoundaryOfPolylineIsEndpoints</c> reporting inconclusive.
/// </summary>
/// <remarks>
///     ArcGIS keeps a multipoint's points as coordinate arrays. <c>Multipoint.Points</c> is
///     <c>IReadOnlyList&lt;Point&gt;</c>, so a payload carrying the raw arrays fails to deserialize at
///     <c>$.points[0]</c>. <c>buildDotNetMultipoint</c> in <c>Scripts/multipoint.ts</c> now maps each coordinate
///     array to a point object, and these tests pin both halves of the contract: the payload shape and the
///     protobuf round trip.
/// </remarks>
[TestClass]
public class MultipointGeometrySerializationTests
{
    // The payload buildDotNetMultipoint (Scripts/multipoint.ts) returns for the boundary operator's answer to
    // the polyline [(0,0) -> (5,5) -> (10,0)].
    private const string BoundaryResultJson =
        """
        {
            "type": "multipoint",
            "points": [
                { "type": "point", "x": 0, "y": 0 },
                { "type": "point", "x": 10, "y": 0 }
            ],
            "spatialReference": { "wkid": 102100 },
            "isSimple": true,
            "hasM": false,
            "hasZ": false
        }
        """;

    [TestMethod]
    public void BoundaryOperatorPayloadDecodesToMultipoint()
    {
        IGeometryWithoutMeshUnion? geometry =
            JsonSerializer.Deserialize<IGeometryWithoutMeshUnion>(BoundaryResultJson,
                GeoBlazorSerialization.JsonSerializerOptions);

        Multipoint result = Assert.IsInstanceOfType<Multipoint>(geometry);
        Assert.IsNotNull(result.Points);
        Assert.HasCount(2, result.Points);
        Assert.AreEqual(0, result.Points[0].X);
        Assert.AreEqual(0, result.Points[0].Y);
        Assert.AreEqual(10, result.Points[1].X);
        Assert.AreEqual(0, result.Points[1].Y);
        Assert.AreEqual(102100, result.SpatialReference?.Wkid);
    }

    [TestMethod]
    public void MultipointRoundTripsThroughSerializationRecord()
    {
        Multipoint multipoint = new(points: [new Point(x: 1, y: 2), new Point(x: 3, y: 4)],
            spatialReference: new SpatialReference(102100));

        GeometrySerializationRecord record = multipoint.ToProtobuf();

        Assert.AreEqual("multipoint", record.Type);
        Assert.IsNotNull(record.Points);
        Assert.HasCount(2, record.Points);

        Multipoint result = Assert.IsInstanceOfType<Multipoint>(record.FromSerializationRecord());
        Assert.IsNotNull(result.Points);
        Assert.HasCount(2, result.Points);
        Assert.AreEqual(1, result.Points[0].X);
        Assert.AreEqual(2, result.Points[0].Y);
        Assert.AreEqual(3, result.Points[1].X);
        Assert.AreEqual(4, result.Points[1].Y);
        Assert.AreEqual(102100, result.SpatialReference?.Wkid);
    }
}
