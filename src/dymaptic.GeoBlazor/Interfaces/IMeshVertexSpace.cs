namespace dymaptic.GeoBlazor.Interfaces;

/// <summary>
///     Interface for VertexSpace in a Mesh.
/// </summary>
[JsonConverter(typeof(MultiTypeConverter<IMeshVertexSpace>))]
[CodeGenerationIgnore]
public interface IMeshVertexSpace : IProtobufSerializable
{
}