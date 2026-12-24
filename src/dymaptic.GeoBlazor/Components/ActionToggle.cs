namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ActionToggle
{
    /// <inheritdoc />
    public override string Type => "toggle";


    /// <inheritdoc />
    public override ActionBaseSerializationRecord ToProtobuf()
    {
        // `active` and `disabled` are not part of ArcGIS 5.x's ActionToggle and the generator does not emit
        // deprecated members; the protobuf fields stay for wire compatibility.
        return new ActionBaseSerializationRecord(Id.ToString(), Type, Title, null, null, null, Visible,
            ActionId)
        {
            Value = Value
        };
    }
}