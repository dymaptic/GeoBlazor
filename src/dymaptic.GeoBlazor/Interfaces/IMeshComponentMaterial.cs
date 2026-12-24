namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<IMeshComponentMaterial>))]
public partial interface IMeshComponentMaterial : IProtobufSerializable
{
    // Add custom code to this file to override generated code
}