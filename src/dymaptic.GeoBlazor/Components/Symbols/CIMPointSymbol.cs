namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class CIMPointSymbol
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMPointSymbol to its Protobuf serialization record.
    ///     Builds the shared multi-layer block via the base override, overrides
    ///     <c>Effects</c> with the point symbol's own effect collection, then adds
    ///     the point-specific properties.
    /// </summary>
    public override CIMSymbolBaseSerializationRecord ToProtobuf()
    {
        CIMSymbolBaseSerializationRecord record = base.ToProtobuf();

        // CIMPointSymbol shadows the multi-layer Effects with its own
        // ICIMGeometricEffect collection; override the base-set value.
        record.Effects = Effects?
            .Select(e => ((IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>)e).ToProtobuf())
            .ToList();
        record.Color = Color?.ToProtobuf();
        record.Angle = Angle;
        record.AngleAlignment = AngleAlignment?.ToString();
        record.Animations = Animations?
            .Select(a => ((IProtobufSerializable<CIMSymbolAnimationBaseSerializationRecord>)a).ToProtobuf())
            .ToList();
        record.Callout = Callout is null
            ? null
            : ((IProtobufSerializable<CIMCalloutBaseSerializationRecord>)Callout).ToProtobuf();
        record.HaloSize = HaloSize;
        record.HaloSymbol = HaloSymbol?.ToProtobuf();
        record.PrimitiveName = PrimitiveName;
        record.ScaleX = ScaleX;
        record.Symbol3DProperties = Symbol3DProperties is null
            ? null
            : ((IProtobufSerializable<CIM3DSymbolPropertiesSerializationRecord>)Symbol3DProperties).ToProtobuf();

        return record;
    }
}