namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMHatchFill : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMHatchFill to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMHatchFill
        };
        PopulateSymbolLayerBase(record);
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.ExcludeApiKey = ExcludeApiKey;
        record.IsBasemapReferenceLayer = IsBasemapReferenceLayer;
        record.LineSymbol = LineSymbol is null
            ? null
            : ((IProtobufSerializable<CIMSymbolBaseSerializationRecord>)LineSymbol).ToProtobuf();
        record.OffsetX = OffsetX;
        record.OffsetY = OffsetY;
        record.Rotation = Rotation;
        record.Separation = Separation;

        return record;
    }
}