namespace dymaptic.GeoBlazor.Components.Popups;

[ProtobufSerializable]
public partial class PopupExpressionInfo : IProtobufSerializable<PopupExpressionInfoSerializationRecord>
{
    /// <inheritdoc />
    public PopupExpressionInfoSerializationRecord ToProtobuf()
    {
        return new PopupExpressionInfoSerializationRecord(Id.ToString(), Expression, Name, Title, ReturnType);
    }
}