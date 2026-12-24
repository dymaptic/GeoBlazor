namespace dymaptic.GeoBlazor.Components;

/// <summary>
///     Represents the padding, in pixels, applied to each side of a component such as a view.
/// </summary>
public class Padding : MapComponent
{
    /// <summary>
    ///     The padding, in pixels, on the left side.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Left { get; set; }

    /// <summary>
    ///     The padding, in pixels, on the top side.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Top { get; set; }

    /// <summary>
    ///     The padding, in pixels, on the right side.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Right { get; set; }

    /// <summary>
    ///     The padding, in pixels, on the bottom side.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Bottom { get; set; }
}