namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMPictureStroke : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMPictureStroke to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMPictureStroke
        };
        PopulateStroke(record);
        record.ColorSubstitutions = ColorSubstitutions?
            .Select(c => ((IProtobufSerializable<CIMColorSubstitutionSerializationRecord>)c).ToProtobuf())
            .ToList();
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.ExcludeApiKey = ExcludeApiKey;
        record.IsBasemapReferenceLayer = IsBasemapReferenceLayer;
        record.TextureFilter = TextureFilter?.ToString();
        record.TintColor = TintColor?.ToArray();
        record.Url = Url;

        return record;
    }
}