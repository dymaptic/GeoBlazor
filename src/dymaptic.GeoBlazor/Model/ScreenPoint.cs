namespace dymaptic.GeoBlazor.Model;

[ProtobufSerializable]
public partial record ScreenPoint : IProtobufSerializable<ScreenPointSerializationRecord>
{
    /// <inheritdoc />
    public ScreenPointSerializationRecord ToProtobuf() => new(X, Y);
}
