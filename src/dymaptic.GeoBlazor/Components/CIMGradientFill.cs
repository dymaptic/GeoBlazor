namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGradientFill : IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGradientFill to its (flattened) Protobuf serialization record.
    /// </summary>
    public CIMSymbolLayerBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolLayerBaseSerializationRecord record = new()
        {
            Id = Id.ToString(),
            Type = CIMSymbolLayerBaseType.CIMGradientFill
        };
        PopulateSymbolLayerBase(record);
        record.Angle = Angle;
        record.ColorRamp = ColorRamp is null
            ? null
            : ((IProtobufSerializable<CIMColorRampBaseSerializationRecord>)ColorRamp).ToProtobuf();
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.ExcludeApiKey = ExcludeApiKey;
        record.GradientMethod = GradientMethod?.ToString();
        record.GradientSize = GradientSize;
        record.GradientSizeUnits = GradientSizeUnits?.ToString();
        record.GradientType = GradientType?.ToString();
        record.Interval = Interval;
        record.IsBasemapReferenceLayer = IsBasemapReferenceLayer;

        return record;
    }
}