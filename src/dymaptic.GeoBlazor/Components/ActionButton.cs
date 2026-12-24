namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ActionButton
{
    /// <inheritdoc />
    public override string Type => "button";


    /// <inheritdoc />
    public override ActionBaseSerializationRecord ToProtobuf()
    {
        // ArcGIS 5.x dropped `className`, `active` and `disabled` from ActionButton, and the generator does
        // not emit deprecated members, so there is nothing left to carry them. The protobuf fields stay for
        // wire compatibility.
        return new ActionBaseSerializationRecord(Id.ToString(), Type, Title, null, null, null, Visible,
            ActionId)
        {
            Image = Image
        };
    }
}