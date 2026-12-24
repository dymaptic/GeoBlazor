namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CIMLineCallout : IProtobufSerializable<CIMCalloutBaseSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Converts this CIMLineCallout to its Protobuf serialization record.
    /// </summary>
    public CIMCalloutBaseSerializationRecord ToProtobuf()
    {
        return new CIMCalloutBaseSerializationRecord
        {
            Id = Id.ToString(),
            Type = CIMCalloutBaseType.CIMLineCallout,
            Gap = Gap,
            LeaderLineSymbol = LeaderLineSymbol?.ToProtobuf(),
            LeaderOffset = LeaderOffset,
            LeaderTolerance = LeaderTolerance,
            LineStyle = LineStyle?.ToString()
        };
    }
}