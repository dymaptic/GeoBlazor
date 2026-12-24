namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMMaterialSymbolLayer : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMaterialSymbolLayer to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMMaterialSymbolLayer
        };
        PopulateSymbolLayerBase(record);
        // CIMMaterialSymbolLayer does not shadow Effects, so Effects is the base ICIMGeometricEffectType list.
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.Color = Color?.ToArray();
        record.MaterialMode = MaterialMode?.ToString();

        return record;
    }
}