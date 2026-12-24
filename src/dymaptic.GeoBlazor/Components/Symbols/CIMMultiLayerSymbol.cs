namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class CIMMultiLayerSymbol
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMultiLayerSymbol to its Protobuf serialization record.
    ///     Adds the shared multi-layer block (Effects, SymbolLayers, ThumbnailURI,
    ///     UseRealWorldSymbolSizes) on top of the base record. This is an
    ///     intermediate type, so it does not set a concrete discriminator itself;
    ///     the polymorphic <c>Type</c> is set by the base for the actual leaf.
    /// </summary>
    public override CIMSymbolBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolBaseSerializationRecord record = base.ToProtobuf();
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.SymbolLayers = SymbolLayers?
            .Select(l => ((IProtobufSerializable<CIMSymbolLayerBaseSerializationRecord>)l).ToProtobuf())
            .ToList();
        record.ThumbnailURI = ThumbnailURI;
        record.UseRealWorldSymbolSizes = UseRealWorldSymbolSizes;

        return record;
    }
}