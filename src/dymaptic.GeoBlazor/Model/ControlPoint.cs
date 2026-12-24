namespace dymaptic.GeoBlazor.Model;

[ProtobufSerializable]
public partial record ControlPoint : IProtobufSerializable<ControlPointSerializationRecord>
{
    // Add custom code to this file to override generated code

    /// <inheritdoc />
    public ControlPointSerializationRecord ToProtobuf()
    {
        return new ControlPointSerializationRecord(MapPoint?.ToProtobuf(), SourcePoint?.ToProtobuf());
    }
}