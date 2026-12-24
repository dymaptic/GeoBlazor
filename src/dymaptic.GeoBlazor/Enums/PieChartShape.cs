namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Available Shapes for the PieChart Renderer
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<PieChartShape>))]
public enum PieChartShape
{
#pragma warning disable CS1591
    [EnumMember(Value = "pie")]
    Pie,
    [EnumMember(Value = "donut")]
    Donut
#pragma warning restore CS1591
}