using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     ArcGIS declares a raster dimension's <c>values</c> as <c>(number | [number, number])[]</c>: a service that
///     reports slices sends one number per entry, while a service that reports ranges sends a <c>[min, max]</c> pair.
///     The generator used to read that union as a collection of collections of <see cref="double" />, which can only
///     express the pair form, so every flat payload failed to deserialize and each WCS layer add from the
///     <c>/wcslayers</c> sample logged a <see cref="JsonException" /> for
///     <c>serviceRasterInfo.multidimensionalInfo.variables[0].dimensions[0].values[0]</c>. A dimension value is now a
///     <see cref="NumberOrRange" />, which holds either shape.
/// </summary>
[TestClass]
public sealed class RasterDimensionValuesDeserializationTests
{
    /// <summary>
    ///     The payload is the sea-temperature service the <c>/wcslayers</c> sample points at: both of its dimensions
    ///     report slices (<c>hasRanges: false</c>), so every entry of every <c>values</c> array is a bare number.
    /// </summary>
    [TestMethod]
    public void FlatDimensionValuesFromTheSeaTemperatureServiceDeserialize()
    {
        string json = File.ReadAllText("SeaTemperatureMultidimensionalInfo.json");

        RasterInfo? rasterInfo = JsonSerializer.Deserialize<RasterInfo>(json,
            GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(rasterInfo, "The sea temperature raster info did not deserialize.");
        Assert.IsNotNull(rasterInfo.MultidimensionalInfo, "multidimensionalInfo is missing.");
        Assert.HasCount(1, rasterInfo.MultidimensionalInfo.Variables);

        RasterMultidimensionalInfoVariable variable = rasterInfo.MultidimensionalInfo.Variables.First();
        Assert.AreEqual("water_temp", variable.Name);
        Assert.IsNotNull(variable.Dimensions);
        Assert.HasCount(2, variable.Dimensions);

        AssertSliceFormDimension(variable.Dimensions[0], "StdTime", 69, 1396828800000, 1404000000000);
        AssertSliceFormDimension(variable.Dimensions[1], "StdZ", 40, -5000, 0);
    }

    /// <summary>
    ///     A dimension that reports ranges (<c>hasRanges: true</c>) keeps each <c>[min, max]</c> pair as one entry,
    ///     which is the shape the old collection-of-collections type could read.
    /// </summary>
    [TestMethod]
    public void RangedDimensionValuesKeepEachPairAsOneEntry()
    {
        const string json = """
                            {
                                "multidimensionalInfo": {
                                    "variables": [
                                        {
                                            "name": "salinity",
                                            "dimensions": [
                                                {
                                                    "name": "StdZ",
                                                    "hasRanges": true,
                                                    "values": [[-5000, -4000], [-100, 0]]
                                                }
                                            ]
                                        }
                                    ]
                                }
                            }
                            """;

        RasterInfo? rasterInfo = JsonSerializer.Deserialize<RasterInfo>(json,
            GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(rasterInfo?.MultidimensionalInfo);
        RasterDimensionalInfo dimension = rasterInfo.MultidimensionalInfo.Variables.First().Dimensions!.Single();

        Assert.IsNotNull(dimension.Values);
        Assert.HasCount(2, dimension.Values);
        Assert.IsNull(dimension.Values.First().Number, "A range entry carries no single value.");
        CollectionAssert.AreEqual(new[] { -5000d, -4000d }, dimension.Values.First().Range!.ToArray());
        CollectionAssert.AreEqual(new[] { -100d, 0d }, dimension.Values.Last().Range!.ToArray());
    }

    /// <summary>
    ///     The reported defect came in with a layer: a WCS layer arrives as its own property bag through
    ///     <c>LayerConverter</c>, and its <c>serviceRasterInfo</c> carries the multidimensional info. This is the
    ///     path the sample took, not only a bare <see cref="RasterInfo" /> read.
    /// </summary>
    [TestMethod]
    public void WcsLayerServiceRasterInfoFromTheSeaTemperatureServiceDeserializes()
    {
        JsonObject layerPayload = new()
        {
            ["type"] = "wcs",
            ["url"] = "https://sampleserver6.arcgisonline.com/arcgis/services/ScientificData/SeaTemperature/ImageServer/WCSServer",
            ["serviceRasterInfo"] = JsonNode.Parse(File.ReadAllText("SeaTemperatureMultidimensionalInfo.json"))
        };

        Layer? layer = JsonSerializer.Deserialize<Layer>(layerPayload.ToJsonString(),
            GeoBlazorSerialization.JsonSerializerOptions);

        WCSLayer wcsLayer = Assert.IsInstanceOfType<WCSLayer>(layer);
        Assert.IsNotNull(wcsLayer.ServiceRasterInfo?.MultidimensionalInfo);

        RasterDimensionalInfo stdZ = wcsLayer.ServiceRasterInfo.MultidimensionalInfo.Variables.First()
            .Dimensions!.First(d => d.Name == "StdZ");
        Assert.IsNotNull(stdZ.Values);
        IReadOnlyCollection<NumberOrRange> stdZValues = stdZ.Values;
        Assert.HasCount(40, stdZValues);
        Assert.AreEqual(-5000d, stdZValues.First().Number);
        Assert.AreEqual(0d, stdZValues.Last().Number);
    }

    /// <summary>
    ///     Both shapes survive a round trip. A slice is written back as the bare number ArcGIS sent, not as a
    ///     one-element array: the declared range is a two-element tuple, so a one-element array is not the slice
    ///     it came from.
    /// </summary>
    [TestMethod]
    public void DimensionValuesRoundTripToTheShapeArcGISSent()
    {
        const string json = """
                            {
                                "multidimensionalInfo": {
                                    "variables": [
                                        {
                                            "name": "salinity",
                                            "dimensions": [
                                                { "name": "StdZ", "values": [0, -10] },
                                                { "name": "StdZRange", "hasRanges": true, "values": [[-5000, -4000]] }
                                            ]
                                        }
                                    ]
                                }
                            }
                            """;

        RasterInfo? rasterInfo = JsonSerializer.Deserialize<RasterInfo>(json,
            GeoBlazorSerialization.JsonSerializerOptions)!;

        string roundTripped = JsonSerializer.Serialize(rasterInfo.MultidimensionalInfo,
            GeoBlazorSerialization.JsonSerializerOptions);

        StringAssert.Contains(roundTripped, "\"values\":[0,-10]");
        StringAssert.Contains(roundTripped, "\"values\":[[-5000,-4000]]");
    }

    /// <summary>
    ///     A service can send an entry the declared tuple does not admit, such as a one-element array. The read
    ///     skips that entry rather than failing the enclosing raster info, which is how the converter already
    ///     treats an unknown discriminator and a null entry, so one malformed dimension value cannot take the
    ///     layer's raster info down with it.
    /// </summary>
    [TestMethod]
    public void AMalformedRangeEntryIsSkippedRatherThanFailingTheRead()
    {
        const string json = """
                            {
                                "multidimensionalInfo": {
                                    "variables": [
                                        {
                                            "name": "salinity",
                                            "dimensions": [
                                                { "name": "StdZ", "hasRanges": true, "values": [[5], [1, 2]] }
                                            ]
                                        }
                                    ]
                                }
                            }
                            """;

        RasterInfo? rasterInfo = JsonSerializer.Deserialize<RasterInfo>(json,
            GeoBlazorSerialization.JsonSerializerOptions);

        IReadOnlyCollection<NumberOrRange>? values =
            rasterInfo?.MultidimensionalInfo?.Variables.First().Dimensions![0].Values;
        Assert.IsNotNull(values, "One malformed entry must not fail the enclosing raster info.");
        Assert.HasCount(2, values);
        Assert.IsNull(values.First().Number, "A skipped entry carries no single value.");
        Assert.IsNull(values.First().Range, "A one-element array is not a range, so it is not stored as one.");
        CollectionAssert.AreEqual(new[] { 1d, 2d }, values.Last().Range!.ToArray());
    }

    /// <summary>
    ///     A null entry in <c>values</c> is outside the declared union, and System.Text.Json leaves a null element
    ///     of a reference-typed collection null rather than calling the converter for it. Pinned so the behaviour is
    ///     a decision rather than an accident: a caller reading a payload like this filters the nulls.
    /// </summary>
    [TestMethod]
    public void ANullDimensionEntryStaysNull()
    {
        const string json = """
                            {
                                "multidimensionalInfo": {
                                    "variables": [
                                        {
                                            "name": "salinity",
                                            "dimensions": [
                                                { "name": "StdZ", "values": [null, [1, 2]] }
                                            ]
                                        }
                                    ]
                                }
                            }
                            """;

        RasterInfo? rasterInfo = JsonSerializer.Deserialize<RasterInfo>(json,
            GeoBlazorSerialization.JsonSerializerOptions);

        IReadOnlyCollection<NumberOrRange>? values =
            rasterInfo?.MultidimensionalInfo?.Variables.First().Dimensions![0].Values;
        Assert.IsNotNull(values);
        Assert.HasCount(2, values);
        Assert.IsNull(values.First(), "A null entry is not a value, and is left null rather than invented.");
        CollectionAssert.AreEqual(new[] { 1d, 2d }, values.Last().Range!.ToArray());
    }

    /// <summary>
    ///     A dimension value can be built in C# and read back, which is what a caller assembling a
    ///     <see cref="RasterDimensionalInfo" /> for a layer needs.
    /// </summary>
    [TestMethod]
    public void ADimensionValueIsBuiltFromEitherShape()
    {
        RasterDimensionalInfo slices = new("StdZ", Values: [new NumberOrRange(number: -5000)]);
        RasterDimensionalInfo ranges = new("StdZ", Values: [new NumberOrRange(range: [-5000, -4000])]);
        IReadOnlyCollection<NumberOrRange> sliceValues = slices.Values!;
        IReadOnlyCollection<NumberOrRange> rangeValues = ranges.Values!;

        Assert.AreEqual(-5000d, sliceValues.Single().Number);
        Assert.IsNull(sliceValues.Single().Range);
        Assert.IsNull(rangeValues.Single().Number);
        CollectionAssert.AreEqual(new[] { -5000d, -4000d }, rangeValues.Single().Range!.ToArray());
    }

    private static void AssertSliceFormDimension(RasterDimensionalInfo dimension, string name, int count,
        double first, double last)
    {
        Assert.AreEqual(name, dimension.Name);
        Assert.IsNotNull(dimension.Values, $"{name} has no values.");
        Assert.HasCount(count, dimension.Values);

        foreach (NumberOrRange value in dimension.Values)
        {
            Assert.IsNotNull(value.Number, $"{name} reported a value that is not a single number.");
            Assert.IsNull(value.Range, $"{name} reported a slice with a range.");
        }

        Assert.AreEqual(first, dimension.Values.First().Number, $"{name} reported an unexpected first value.");
        Assert.AreEqual(last, dimension.Values.Last().Number, $"{name} reported an unexpected last value.");
    }
}
