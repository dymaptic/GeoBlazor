namespace dymaptic.GeoBlazor.Components;

public partial class CIMScaleDependentSizeVariation
    : IProtobufSerializable<CIMScaleDependentSizeVariationSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMScaleDependentSizeVariation to its Protobuf serialization record.
    /// </summary>
    public CIMScaleDependentSizeVariationSerializationRecord ToProtobuf()
    {
        return new CIMScaleDependentSizeVariationSerializationRecord
        {
            Id = Id.ToString(),
            Scale = Scale,
            Size = Size
        };
    }
}