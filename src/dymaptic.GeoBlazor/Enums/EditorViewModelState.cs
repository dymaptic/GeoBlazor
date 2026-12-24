namespace dymaptic.GeoBlazor.Enums;

/// <summary>
///     Represents the state of the EditorViewModel.
/// </summary>
[JsonConverter(typeof(EnumMemberConverter<EditorViewModelState>))]
public enum EditorViewModelState
{
#pragma warning disable CS1591
    [EnumMember(Value = "adding-attachment")]
    AddingAttachment,
    [EnumMember(Value = "awaiting-feature-creation-info")]
    AwaitingFeatureCreationInfo,
    [EnumMember(Value = "awaiting-feature-to-create")]
    AwaitingFeatureToCreate,
    [EnumMember(Value = "awaiting-feature-to-update")]
    AwaitingFeatureToUpdate,
    [EnumMember(Value = "awaiting-update-feature-candidate")]
    AwaitingUpdateFeatureCandidate,
    [EnumMember(Value = "creating-features")]
    CreatingFeatures,
    [EnumMember(Value = "disabled")]
    Disabled,
    [EnumMember(Value = "editing-attributes")]
    EditingAttributes,
    [EnumMember(Value = "editing-attachment")]
    EditingAttachment,
    [EnumMember(Value = "editing-existing-feature")]
    EditingExistingFeature,
    [EnumMember(Value = "editing-new-feature")]
    EditingNewFeature,
    [EnumMember(Value = "ready")]
    Ready
#pragma warning restore CS1591
}