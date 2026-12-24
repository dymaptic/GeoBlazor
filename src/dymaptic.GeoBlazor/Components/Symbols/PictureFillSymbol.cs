namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class PictureFillSymbol
{


    /// <inheritdoc />
    public override SymbolType Type => SymbolType.PictureFill;


    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), null)
        {
            Url = Url,
            Width = Width?.Points,
            Height = Height?.Points,
            Xoffset = Xoffset?.Points,
            Yoffset = Yoffset?.Points,
            Xscale = Xscale,
            Yscale = Yscale,
            Outline = Outline?.ToProtobuf()
        };
    }
}