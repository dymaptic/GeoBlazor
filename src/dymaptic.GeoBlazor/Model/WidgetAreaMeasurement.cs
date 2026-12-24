namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     The area and perimeter of a completed area measurement, as ArcGIS reports it on
///     <see cref="AreaMeasurement2DViewModel.Measurement" />.
/// </summary>
/// <remarks>
///     ArcGIS declares <c>AreaMeasurement</c> as a plain shape in <c>widgets/types.d.ts</c>, and the parser models
///     that shape as the <see cref="IWidgetAreaMeasurement" /> interface. An interface alone cannot be deserialized,
///     so <see cref="MultiTypeConverter{T}" /> found no implementation and every read of the property came back
///     null. This record is that missing implementation: it is the value ArcGIS sends, materialized on the .NET
///     side, and it never round-trips back to a live ArcGIS object.
/// </remarks>
[CodeGenerationIgnore]
public record WidgetAreaMeasurement : IWidgetAreaMeasurement
{
    /// <summary>
    ///     The area of the measured polygon, in square meters.
    /// </summary>
    public double Area { get; set; }

    /// <summary>
    ///     The measured polygon.
    /// </summary>
    public Polygon Geometry { get; set; } = null!;

    /// <summary>
    ///     The perimeter of the measured polygon, in meters.
    /// </summary>
    public double Perimeter { get; set; }

    /// <summary>
    ///     Updates <see cref="Area" /> on this value. ArcGIS is never contacted, because this record is a snapshot
    ///     of a measurement ArcGIS already reported.
    /// </summary>
    public Task SetArea(double value)
    {
        Area = value;

        return Task.CompletedTask;
    }

    /// <summary>
    ///     Updates <see cref="Geometry" /> on this value. ArcGIS is never contacted, because this record is a
    ///     snapshot of a measurement ArcGIS already reported.
    /// </summary>
    public Task SetGeometry(Polygon value)
    {
        Geometry = value;

        return Task.CompletedTask;
    }

    /// <summary>
    ///     Updates <see cref="Perimeter" /> on this value. ArcGIS is never contacted, because this record is a
    ///     snapshot of a measurement ArcGIS already reported.
    /// </summary>
    public Task SetPerimeter(double value)
    {
        Perimeter = value;

        return Task.CompletedTask;
    }

    /// <summary>
    ///     The current value of <see cref="Area" />.
    /// </summary>
    public Task<double?> GetArea()
    {
        return Task.FromResult<double?>(Area);
    }

    /// <summary>
    ///     The current value of <see cref="Geometry" />.
    /// </summary>
    public Task<Polygon?> GetGeometry()
    {
        return Task.FromResult<Polygon?>(Geometry);
    }

    /// <summary>
    ///     The current value of <see cref="Perimeter" />.
    /// </summary>
    public Task<double?> GetPerimeter()
    {
        return Task.FromResult<double?>(Perimeter);
    }
}
