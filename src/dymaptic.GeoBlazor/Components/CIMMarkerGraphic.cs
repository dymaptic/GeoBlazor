namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMMarkerGraphic : IProtobufSerializable<CIMMarkerGraphicSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMMarkerGraphic to its Protobuf serialization record.
    /// </summary>
    public CIMMarkerGraphicSerializationRecord ToProtobuf()
    {
        return new CIMMarkerGraphicSerializationRecord
        {
            Id = Id.ToString(),
            Geometry = Geometry is null
                ? null
                : ((IProtobufSerializable<ExternalReferenceGeometryBaseSerializationRecord>)Geometry).ToProtobuf(),
            Symbol = Symbol is null
                ? null
                : ((IProtobufSerializable<CIMSymbolBaseSerializationRecord>)Symbol).ToProtobuf(),
            TextString = TextString,
            PrimitiveName = PrimitiveName
        };
    }
}