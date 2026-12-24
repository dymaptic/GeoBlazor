namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMSolidFill : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMSolidFill to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMSolidFill
        };
        PopulateSymbolLayerBase(record);
        record.Animations = Animations?
            .Select(a => ((IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>)a).ToProtobuf())
            .ToList();
        record.Color = Color?.ToArray();
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.ExcludeApiKey = ExcludeApiKey;
        record.IsBasemapReferenceLayer = IsBasemapReferenceLayer;

        return record;
    }
}