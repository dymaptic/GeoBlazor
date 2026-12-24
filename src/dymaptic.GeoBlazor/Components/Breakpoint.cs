namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(BreakpointConverter))]
public partial class Breakpoint
{


    /// <summary>
    ///     Determines if the breakpoint is on or off.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public bool? BoolValue { get; set; }

    /// <summary>
    ///     The maximum width of the View at which the popup will be set to dockEnabled automatically.
    ///     DefaultValue: 544
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Width { get; set; }

    /// <summary>
    ///     The maximum height of the View at which the popup will be set to dockEnabled automatically.
    ///     DefaultValue: 544
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? Height { get; set; }
}