namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class TextSymbol
{
    /// <inheritdoc />
    public override SymbolType Type => SymbolType.Text;


    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), Color?.ToProtobuf())
        {
            Text = Text,
            HaloColor = HaloColor?.ToProtobuf(),
            HaloSize = HaloSize?.Points,
            Font = Font?.ToProtobuf(),
            Angle = Angle,
            BackgroundColor = BackgroundColor?.ToProtobuf(),
            BorderLineSize = BorderLineSize,
            BorderLineColor = BorderLineColor?.ToProtobuf(),
            HorizontalAlignment = HorizontalAlignment?.ToWireValue(),
            Kerning = Kerning,
            LineHeight = LineHeight,
            LineWidth = LineWidth?.Points,
            Rotated = Rotated,
            VerticalAlignment = VerticalAlignment?.ToWireValue(),
            Xoffset = Xoffset?.Points,
            Yoffset = Yoffset?.Points
        };
    }
}