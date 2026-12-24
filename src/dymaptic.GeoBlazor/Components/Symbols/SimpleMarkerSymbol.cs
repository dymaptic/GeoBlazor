namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class SimpleMarkerSymbol
{


    /// <inheritdoc />
    public override SymbolType Type => SymbolType.SimpleMarker;


    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), Color?.ToProtobuf())
        {
            Outline = Outline?.ToProtobuf(),
            Size = Size?.Points,
            Style = Style?.ToWireValue(),
            Angle = Angle,
            Xoffset = Xoffset?.Points,
            Yoffset = Yoffset?.Points
        };
    }
}