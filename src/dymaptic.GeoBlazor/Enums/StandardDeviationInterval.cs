namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Standard deviation interval options for the <c>ClassBreaksRenderer</c> parameters family.
/// </summary>
[CodeGenerationIgnore]
[JsonConverter(typeof(NumericEnumMemberConverter<StandardDeviationInterval>))]
public enum StandardDeviationInterval
{
#pragma warning disable CS1591
    [EnumMember(Value = "1")]
    One,
    [EnumMember(Value = "0.5")]
    Zero_Five,
    [EnumMember(Value = "0.33")]
    Zero_ThirtyThree,
    [EnumMember(Value = "0.25")]
    Zero_TwentyFive
#pragma warning restore CS1591
}