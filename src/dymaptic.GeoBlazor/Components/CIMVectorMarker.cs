namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMVectorMarker : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMVectorMarker to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMVectorMarker
        };
        PopulateMarker(record);
        // VectorMarker shadows the Marker AnchorPoint with a CIMVectorMarkerAnchorPoint -> dedicated record field.
        record.AnchorPointVector = AnchorPoint is null
            ? null
            : ((IProtobufSerializable<CIMVectorMarkerAnchorPointSerializationRecord>)AnchorPoint).ToProtobuf();
        record.AnchorPointUnits = AnchorPointUnits?.ToString();
        record.Animations = Animations?
            .Select(a => ((IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>)a).ToProtobuf())
            .ToList();
        record.ClippingPath = ClippingPath is null
            ? null
            : ((IProtobufSerializable<CIMClippingPathSerializationRecord>)ClippingPath).ToProtobuf();
        record.Depth3D = Depth3D;
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.ExcludeApiKey = ExcludeApiKey;
        record.Frame = Frame is null
            ? null
            : ((IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>)Frame).ToProtobuf();
        record.IsBasemapReferenceLayer = IsBasemapReferenceLayer;
        record.MarkerGraphics = MarkerGraphics?
            .Select(g => ((IProtobufSerializable<CIMMarkerGraphicSerializationRecord>)g).ToProtobuf())
            .ToList();
        record.RespectFrame = RespectFrame;
        record.ScaleSymbolsProportionally = ScaleSymbolsProportionally;
        record.VerticalOrientation3D = VerticalOrientation3D;

        return record;
    }
}