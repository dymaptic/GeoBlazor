namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class MapFont : IProtobufSerializable<MapFontSerializationRecord>
{


    /// <inheritdoc />
    public MapFontSerializationRecord ToProtobuf()
    {
        return new MapFontSerializationRecord(Id.ToString(), Size?.Points, Family, Style?.ToWireValue(),
            Weight?.ToWireValue(), Decoration?.ToWireValue());
    }
}