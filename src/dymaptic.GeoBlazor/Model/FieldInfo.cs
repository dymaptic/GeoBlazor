namespace dymaptic.GeoBlazor.Model;

[ProtobufSerializable]
public partial record FieldInfo : IProtobufSerializable<FieldInfoSerializationRecord>
{


    /// <inheritdoc />
    public FieldInfoSerializationRecord ToProtobuf()
    {
        return // FieldInfo is a plain data record, so it carries no MapComponent Id; the serialization
               // record's Id field stays empty.
            new FieldInfoSerializationRecord(string.Empty, FieldName, Label, Tooltip,
            StringFieldOption?.ToWireValue(), Format?.ToProtobuf(), IsEditable, Visible);
    }
}