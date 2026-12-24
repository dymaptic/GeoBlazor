// Hand-maintained, and deliberately not generator-owned: 5.x declares LabelClass.labelPlacement as
// PointPlacement | PolylinePlacement | PolygonPlacement | PlacementType3D and declares no type named
// LabelPlacement at all, so the parse reaches the custom-rule name with no members and would emit an
// empty enum body over this one. TypesWithCustomImplementations defers the type to this file and
// [CodeGenerationIgnore] keeps it deferred.

namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.enums.labelplacement">GeoBlazor Docs</a>
///     The position of the <c>Label</c>. Possible values are based on the feature type. This property requires a value.
/// </summary>
[JsonConverter(typeof(LabelPlacementStringConverter))]
[CodeGenerationIgnore]
public enum LabelPlacement
{
#pragma warning disable CS1591
    [EnumMember(Value = "above-center")]
    AboveCenter,
    [EnumMember(Value = "above-left")]
    AboveLeft,
    [EnumMember(Value = "above-right")]
    AboveRight,
    [EnumMember(Value = "below-center")]
    BelowCenter,
    [EnumMember(Value = "below-left")]
    BelowLeft,
    [EnumMember(Value = "below-right")]
    BelowRight,
    [EnumMember(Value = "center-center")]
    CenterCenter,
    [EnumMember(Value = "center-left")]
    CenterLeft,
    [EnumMember(Value = "center-right")]
    CenterRight,
    [EnumMember(Value = "above-after")]
    AboveAfter,
    [EnumMember(Value = "above-along")]
    AboveAlong,
    [EnumMember(Value = "above-before")]
    AboveBefore,
    [EnumMember(Value = "above-start")]
    AboveStart,
    [EnumMember(Value = "above-end")]
    AboveEnd,
    [EnumMember(Value = "below-after")]
    BelowAfter,
    [EnumMember(Value = "below-along")]
    BelowAlong,
    [EnumMember(Value = "below-before")]
    BelowBefore,
    [EnumMember(Value = "below-start")]
    BelowStart,
    [EnumMember(Value = "below-end")]
    BelowEnd,
    [EnumMember(Value = "center-after")]
    CenterAfter,
    [EnumMember(Value = "center-along")]
    CenterAlong,
    [EnumMember(Value = "center-before")]
    CenterBefore,
    [EnumMember(Value = "center-start")]
    CenterStart,
    [EnumMember(Value = "center-end")]
    CenterEnd,
    [EnumMember(Value = "always-horizontal")]
    AlwaysHorizontal,
    [EnumMember(Value = "dynamic")]
    Dynamic
#pragma warning restore CS1591
}