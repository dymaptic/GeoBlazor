namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMCharacterMarker : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMCharacterMarker to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMCharacterMarker
        };
        PopulateMarker(record);
        // CharacterMarker uses the inherited Marker AnchorPoint (ExternalReferencePoint) -> geometry record field.
        record.AnchorPoint = AnchorPoint is null
            ? null
            : ((IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>)AnchorPoint).ToProtobuf();
        record.AnchorPointUnits = AnchorPointUnits?.ToString();
        record.CharacterIndex = CharacterIndex;
        record.Depth3D = Depth3D;
        record.FontFamilyName = FontFamilyName;
        record.FontStyleName = FontStyleName;
        record.FontType = FontType?.ToString();
        record.RespectFrame = RespectFrame;
        record.ScaleSymbolsProportionally = ScaleSymbolsProportionally;
        record.ScaleX = ScaleX;
        record.Symbol = Symbol is null
            ? null
            : ((IProtobufSerializable<CIMSymbolBaseSerializationRecord>)Symbol).ToProtobuf();
        record.VerticalOrientation3D = VerticalOrientation3D;

        return record;
    }
}