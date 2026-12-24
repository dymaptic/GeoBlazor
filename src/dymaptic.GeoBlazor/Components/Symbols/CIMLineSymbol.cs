namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class CIMLineSymbol
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMLineSymbol to its Protobuf serialization record.
    ///     Builds the shared multi-layer block via the base override, then adds
    ///     the line-specific <c>Color</c>.
    /// </summary>
    public override CIMSymbolBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolBaseSerializationRecord record = base.ToProtobuf();

        // CIMLineSymbol shadows the multi-layer Effects with its own
        // ICIMGeometricEffect collection; override the base-set value.
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.Color = Color?.ToProtobuf();

        return record;
    }
}