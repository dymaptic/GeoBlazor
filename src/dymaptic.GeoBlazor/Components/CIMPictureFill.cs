namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMPictureFill : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMPictureFill to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMPictureFill
        };
        PopulateSymbolLayerBase(record);
        record.ColorSubstitutions = ColorSubstitutions?
            .Select(c => ((IProtobufSerializable<CIMColorSubstitutionSerializationRecord>)c).ToProtobuf())
            .ToList();
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.ExcludeApiKey = ExcludeApiKey;
        record.Height = Height;
        record.IsBasemapReferenceLayer = IsBasemapReferenceLayer;
        record.OffsetX = OffsetX;
        record.OffsetY = OffsetY;
        record.Rotation = Rotation;
        record.ScaleX = ScaleX;
        record.TextureFilter = TextureFilter?.ToString();
        record.TintColor = TintColor?.ToArray();
        record.Url = Url;

        return record;
    }
}