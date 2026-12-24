namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMGeometricEffectRegularPolygon : IProtobufSerializable<CIMGeometricEffectBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMGeometricEffectRegularPolygon to its Protobuf serialization record.
    /// </summary>
    public CIMGeometricEffectBaseSerializationRecord ToProtobuf()
    {
        return new CIMGeometricEffectBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMGeometricEffectBaseType.CIMGeometricEffectRegularPolygon,
            PrimitiveName = PrimitiveName,
            Angle = Angle,
            Edges = Edges,
            Radius = Radius
        };
    }
}