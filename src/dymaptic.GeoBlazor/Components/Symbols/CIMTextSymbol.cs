namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class CIMTextSymbol
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMTextSymbol to its Protobuf serialization record.
    ///     CIMTextSymbol extends CIMSymbolBase directly (not the multi-layer
    ///     intermediate), so the base override only supplies the discriminator;
    ///     this method sets the full text-symbol property surface.
    /// </summary>
    public override CIMSymbolBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolBaseSerializationRecord record = base.ToProtobuf();

        record.Color = Color?.ToProtobuf();
        record.Angle = Angle;
        record.HaloSize = HaloSize;
        record.HaloSymbol = HaloSymbol?.ToProtobuf();
        record.Callout = Callout is null
            ? null
            : ((IProtobufSerializable<CIMCalloutBaseSerializationRecord>)Callout).ToProtobuf();
        record.Symbol3DProperties = Symbol3DProperties is null
            ? null
            : ((IProtobufSerializable<CIM3DSymbolPropertiesSerializationRecord>)Symbol3DProperties).ToProtobuf();
        record.AngleX = AngleX;
        record.AngleY = AngleY;
        record.BillboardMode3D = BillboardMode3D?.ToString();
        record.BlockProgression = BlockProgression?.ToString();
        record.CompatibilityMode = CompatibilityMode;
        record.CountryISO = CountryISO;
        record.Depth3D = Depth3D;
        record.DrawGlyphsAsGeometry = DrawGlyphsAsGeometry;
        record.DrawSoftHyphen = DrawSoftHyphen;
        record.ExtrapolateBaselines = ExtrapolateBaselines;
        record.FlipAngle = FlipAngle;
        record.FontEffects = FontEffects?.ToString();
        record.FontEncoding = FontEncoding?.ToString();
        record.FontFamilyName = FontFamilyName;
        record.FontStyleName = FontStyleName;
        record.FontType = FontType?.ToString();
        record.GlyphRotation = GlyphRotation;
        record.Height = Height;
        record.Hinting = Hinting?.ToString();
        record.HorizontalAlignment = HorizontalAlignment?.ToString();
        record.IndentAfter = IndentAfter;
        record.IndentBefore = IndentBefore;
        record.IndentFirstLine = IndentFirstLine;
        record.Kerning = Kerning;
        record.LanguageISO = LanguageISO;
        record.LetterSpacing = LetterSpacing;
        record.LetterWidth = LetterWidth;
        record.Ligatures = Ligatures;
        record.LineGap = LineGap;
        record.LineGapType = LineGapType?.ToString();
        record.OffsetX = OffsetX;
        record.OffsetY = OffsetY;
        record.OffsetZ = OffsetZ;
        record.Overprint = Overprint;
        record.ShadowColor = ShadowColor?.ToList();
        record.ShadowOffsetX = ShadowOffsetX;
        record.ShadowOffsetY = ShadowOffsetY;
        record.SmallCaps = SmallCaps;
        record.Strikethrough = Strikethrough;
        record.Symbol = Symbol?.ToProtobuf();
        record.TextCase = TextCase?.ToString();
        record.TextDirection = TextDirection?.ToString();
        record.Underline = Underline;
        record.VerticalAlignment = VerticalAlignment?.ToString();
        record.VerticalGlyphOrientation = VerticalGlyphOrientation?.ToString();
        record.WordSpacing = WordSpacing;

        return record;
    }
}