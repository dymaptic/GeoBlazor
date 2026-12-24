namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class CIMSymbolReference : IProtobufSerializable<CIMSymbolReferenceSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The CIM type discriminator of this object, <c>CIMSymbolReference</c>.
    /// </summary>
    /// <remarks>
    ///     Every CIM document ArcGIS Pro and the Symbol Builder emit carries this member, and the SDK reads it:
    ///     <c>CIMSymbol.collectRequiredFields</c> only walks <c>data.primitiveOverrides</c> when
    ///     <c>data.type === "CIMSymbolReference"</c>, and that walk is what registers the Arcade expression fields a
    ///     symbol layer's primitive overrides reference. Without it the expressions evaluate against fields the
    ///     layer never fetched. The generated record has no <c>type</c> member, so it is written here.
    /// </remarks>
    public string Type => "CIMSymbolReference";

    /// <summary>
    ///     Converts this CIMSymbolReference to its Protobuf serialization record.
    /// </summary>
    public CIMSymbolReferenceSerializationRecord ToProtobuf()
    {
        return new CIMSymbolReferenceSerializationRecord
        {
            Id = Id.ToString(),
            MaxDistance = MaxDistance,
            MaxScale = MaxScale,
            MinDistance = MinDistance,
            MinScale = MinScale,
            PrimitiveOverrides = PrimitiveOverrides?
                .Select(po => po.ToProtobuf())
                .ToArray(),
            ScaleDependentSizeVariation = ScaleDependentSizeVariation?
                .Select(sds => sds.ToProtobuf())
                .ToArray(),
            StylePath = StylePath,
            Symbol = Symbol is CIMSymbolBase cimSymbol ? cimSymbol.ToProtobuf() : null,
            SymbolName = SymbolName,
            // A Graphic on a GraphicsLayer travels as protobuf, and ArcGIS reads this discriminator off the payload
            // it builds, so it belongs on the wire record and not only on this class.
            Type = Type
        };
    }
}