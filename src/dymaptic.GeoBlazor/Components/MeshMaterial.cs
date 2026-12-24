namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class MeshMaterial
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public virtual MeshComponentMaterialSerializationRecord ToProtobuf()
    {
        return new MeshComponentMaterialSerializationRecord(AlphaCutoff,
            AlphaMode?.ToWireValue(),
            Color?.ToProtobuf(),
            ColorTexture?.ToProtobuf(),
            ColorTextureTransform?.ToProtobuf(),
            DoubleSided,
            NormalTexture?.ToProtobuf(),
            NormalTextureTransform?.ToProtobuf(),
            null, null, null,
            null, null, null,
            null, null)
        {
            Id = Id.ToString()
        };
    }
}