namespace dymaptic.GeoBlazor.Components;

public partial class ElevationSource
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The unit of constant elevation value measured in meters.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public double? ConstantElevation { get; set; }
}