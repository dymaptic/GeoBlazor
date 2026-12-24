namespace dymaptic.GeoBlazor.Model;

[ProtobufSerializable]
public partial record SourcePoint : IProtobufSerializable<SourcePointSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public SourcePointSerializationRecord ToProtobuf()
    {
        return new SourcePointSerializationRecord(X, Y);
    }
}