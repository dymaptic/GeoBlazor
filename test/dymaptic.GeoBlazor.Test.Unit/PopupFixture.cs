using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Events;
using System.Globalization;
using System.Text;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     The deterministic popup event the browser sends for a clicked feature, in the exact text shape
///     <c>buildDotNetPopupTemplateCreatorEvent</c> produces, so a test can compare what .NET reads against the
///     values that went in.
/// </summary>
internal static class PopupFixture
{
    // 4 rings of 500 points is about 50 KB of text, past the 32 KiB a Blazor Server hub accepts, and a state-sized
    // outline of the kind the Alaska polygon is
    internal const int LargeRingCount = 4;

    internal const int LargePointsPerRing = 500;

    internal const string GraphicId = "0d8a2f60-5a64-4a3c-9ce6-1b7d4f1f2a10";

    internal static string EventJson(int ringCount, int pointsPerRing)
    {
        StringBuilder rings = new();

        for (int ring = 0; ring < ringCount; ring++)
        {
            if (ring > 0) rings.Append(',');

            rings.Append('[');

            for (int point = 0; point < pointsPerRing; point++)
            {
                if (point > 0) rings.Append(',');

                (double x, double y) = Coordinate(ring, point, pointsPerRing);
                rings.Append(CultureInfo.InvariantCulture, $"[{x},{y}]");
            }

            rings.Append(']');
        }

        // concatenated rather than interpolated: the closing braces of the JSON would read as interpolation holes
        return "{\"graphic\":{\"id\":\"" + GraphicId + "\",\"attributes\":["
            + "{\"key\":\"state_name\",\"value\":\"Alaska\",\"valueType\":\"esriFieldTypeString\"},"
            + "{\"key\":\"state_fips\",\"value\":\"02\",\"valueType\":\"esriFieldTypeString\"}],"
            + "\"geometry\":{\"type\":\"polygon\",\"rings\":[" + rings + "],"
            + "\"spatialReference\":{\"wkid\":4326}}}}";
    }

    // closed ring: the last point repeats the first, as ArcGIS rings do
    internal static (double X, double Y) Coordinate(int ring, int point, int pointsPerRing)
    {
        int index = point == (pointsPerRing - 1) ? 0 : point;

        return (-170.123456 + (ring * 3.25) + (index * 0.017291), 55.987654 + (ring * 1.5) + (index * 0.009137));
    }

    internal static void AssertLargeEventIntact(PopupTemplateCreatorEvent? received)
    {
        Assert.IsNotNull(received, "The callback never received the event.");
        Assert.IsNotNull(received.Graphic, "The event arrived without its graphic.");
        Assert.AreEqual(GraphicId, received.Graphic.Id.ToString());

        Polygon polygon = Assert.IsInstanceOfType<Polygon>(received.Graphic.Geometry);
        Assert.AreEqual(4326, polygon.SpatialReference?.Wkid, "The spatial reference must survive the transport.");
        Assert.HasCount(LargeRingCount, polygon.Rings!, "Every ring of the polygon must arrive.");

        for (int ring = 0; ring < LargeRingCount; ring++)
        {
            Assert.HasCount(LargePointsPerRing, polygon.Rings[ring], $"Ring {ring} lost points.");

            for (int point = 0; point < LargePointsPerRing; point++)
            {
                (double x, double y) = Coordinate(ring, point, LargePointsPerRing);
                Assert.AreEqual(x, polygon.Rings[ring][point][0], 1e-9, $"x of ring {ring}, point {point}");
                Assert.AreEqual(y, polygon.Rings[ring][point][1], 1e-9, $"y of ring {ring}, point {point}");
            }
        }

        Assert.AreEqual("Alaska", received.Graphic.Attributes["state_name"]);
        Assert.AreEqual("02", received.Graphic.Attributes["state_fips"]);
    }
}
