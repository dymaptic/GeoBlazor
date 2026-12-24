namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class RelatedRecordsInfoFieldOrder : IProtobufSerializable<RelatedRecordsInfoFieldOrderSerializationRecord>
{


    /// <inheritdoc />
    public RelatedRecordsInfoFieldOrderSerializationRecord ToProtobuf()
    {
        return new RelatedRecordsInfoFieldOrderSerializationRecord(Field, Order?.ToWireValue())
        {
            Id = Id.ToString()
        };
    }
}