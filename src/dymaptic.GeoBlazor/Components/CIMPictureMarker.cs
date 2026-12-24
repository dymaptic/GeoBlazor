namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMPictureMarker : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMPictureMarker to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMPictureMarker
        };
        PopulateMarker(record);
        // PictureMarker shadows the Marker AnchorPoint with a CIMPictureMarkerAnchorPoint -> dedicated record field.
        record.AnchorPointPicture = AnchorPoint is null
            ? null
            : ((IProtobufSerializable<CIMPictureMarkerAnchorPointSerializationRecord>)AnchorPoint).ToProtobuf();
        record.AnchorPointUnits = AnchorPointUnits?.ToString();
        record.AnimatedSymbolProperties = AnimatedSymbolProperties is null
            ? null
            : ((IProtobufSerializable<CIMAnimatedSymbolPropertiesSerializationRecord>)AnimatedSymbolProperties).ToProtobuf();
        record.Animations = Animations?
            .Select(a => ((IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>)a).ToProtobuf())
            .ToList();
        record.ColorSubstitutions = ColorSubstitutions?
            .Select(c => ((IProtobufSerializable<CIMColorSubstitutionSerializationRecord>)c).ToProtobuf())
            .ToList();
        record.Depth3D = Depth3D;
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.ExcludeApiKey = ExcludeApiKey;
        record.InvertBackfaceTexture = InvertBackfaceTexture;
        record.IsBasemapReferenceLayer = IsBasemapReferenceLayer;
        record.ScaleX = ScaleX;
        record.TextureFilter = TextureFilter?.ToString();
        record.TintColor = TintColor?.ToArray();
        record.Url = Url;
        record.VerticalOrientation3D = VerticalOrientation3D;

        return record;
    }
}