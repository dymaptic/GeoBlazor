namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class PictureMarkerSymbol
{


    /// <inheritdoc />
    public override SymbolType Type => SymbolType.PictureMarker;


    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), null)
        {
            Url = Url,
            Width = Width?.Points,
            Height = Height?.Points,
            Angle = Angle,
            Xoffset = Xoffset?.Points,
            Yoffset = Yoffset?.Points
        };
    }
}