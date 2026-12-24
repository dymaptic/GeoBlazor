namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMSymbolBase : IProtobufSerializable<CIMSymbolBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMSymbolBase to its Protobuf serialization record.
    ///     Builds the shared block and sets the polymorphic discriminator.
    ///     Concrete subtypes override this to add their own properties.
    /// </summary>
    public virtual CIMSymbolBaseSerializationRecord ToProtobuf()
    {
        return new CIMSymbolBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = Type
        };
    }
}