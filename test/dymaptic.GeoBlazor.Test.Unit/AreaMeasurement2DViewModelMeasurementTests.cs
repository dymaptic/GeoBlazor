using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     ArcGIS declares the finished area measurement as a plain shape in <c>widgets/types.d.ts</c>
///     (<c>AreaMeasurement</c>: the measured polygon plus its area and perimeter). The parser models that shape as
///     the <see cref="IWidgetAreaMeasurement" /> interface, which carries a <see cref="MultiTypeConverter{T}" /> but
///     had no implementing type, so every read of <c>AreaMeasurement2DViewModel.Measurement</c> came back null.
/// </summary>
[TestClass]
public class AreaMeasurement2DViewModelMeasurementTests
{
    /// <summary>
    ///     The payload ArcGIS 5.1.17 hands the wrapper for <c>AreaMeasurement2DViewModel.measurement</c> after a
    ///     polygon has been drawn: a 4326 ring of five points, an area in square meters and a perimeter in meters.
    /// </summary>
    private const string MeasurementJson = """
        {
            "geometry": {
                "type": "polygon",
                "rings": [[[-98.5, 38.5], [-98.4, 38.5], [-98.4, 38.6], [-98.5, 38.6], [-98.5, 38.5]]],
                "spatialReference": { "wkid": 4326 }
            },
            "area": 96434214.5,
            "perimeter": 39876.2
        }
        """;

    [TestMethod]
    public void MeasurementDeserializesToTheSnapshotRecord()
    {
        IWidgetAreaMeasurement? measurement =
            JsonSerializer.Deserialize<IWidgetAreaMeasurement>(MeasurementJson,
                GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(measurement, "the measurement shape must resolve to its implementing record, not null");
        Assert.IsInstanceOfType<WidgetAreaMeasurement>(measurement);
        Assert.AreEqual(96434214.5, measurement.Area, 0.001);
        Assert.AreEqual(39876.2, measurement.Perimeter, 0.001);
        Assert.IsNotNull(measurement.Geometry);
        Assert.HasCount(1, measurement.Geometry.Rings);
        Assert.HasCount(5, measurement.Geometry.Rings[0]);
        Assert.AreEqual(-98.5, measurement.Geometry.Rings[0][0][0], 0.0001);
        Assert.AreEqual(38.5, measurement.Geometry.Rings[0][0][1], 0.0001);
    }

    /// <summary>
    ///     The view model property itself is the member consumers read, so it must carry the resolved value rather
    ///     than a null the converter left behind.
    /// </summary>
    [TestMethod]
    public void AreaMeasurement2DViewModelMeasurementIsNotNull()
    {
        const string viewModelJson = $$"""
            { "measurement": {{MeasurementJson}} }
            """;

        AreaMeasurement2DViewModel? viewModel =
            JsonSerializer.Deserialize<AreaMeasurement2DViewModel>(viewModelJson,
                GeoBlazorSerialization.JsonSerializerOptions);

        Assert.IsNotNull(viewModel);
        Assert.IsNotNull(viewModel.Measurement);
        Assert.IsInstanceOfType<WidgetAreaMeasurement>(viewModel.Measurement);
        Assert.AreEqual(96434214.5, viewModel.Measurement.Area, 0.001);
    }
}
