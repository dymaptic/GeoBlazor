namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(MultiTypeConverter<InputBase>))]
public abstract partial class InputBase
{
    /// <summary>
    ///     Identifies the type of input. This is the input family's own discriminator enum, not the
    ///     <c>InputType</c> declared for the <c>form/elements/inputs/Input</c> family: <c>field</c>,
    ///     <c>group</c>, <c>relationship</c>, <c>text</c> and <c>utilityNetworkAssociations</c> are the terms
    ///     ArcGIS gives the FeatureForm inputs and appear in no <c>InputType</c> union.
    /// </summary>
    public abstract InputBaseType Type { get; }
}
