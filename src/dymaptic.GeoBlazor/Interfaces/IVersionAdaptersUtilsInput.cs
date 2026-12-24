namespace dymaptic.GeoBlazor.Interfaces;

/// <summary>
///     Marker interface for the union of input types accepted by the version adapters utilities,
///     allowing polymorphic serialization of the various concrete input implementations.
/// </summary>
[JsonConverter(typeof(MultiTypeConverter<IVersionAdaptersUtilsInput>))]
public partial interface IVersionAdaptersUtilsInput
{
    // Add custom code to this file to override generated code
}