namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class BarChartMediaInfo
{
    /// <inheritdoc/>
    public override string Type => "bar-chart";

    /// <inheritdoc />
    public override MediaInfoSerializationRecord ToProtobuf()
    {
        return new MediaInfoSerializationRecord(Id.ToString(), "bar-chart")
        {
            AltText = AltText,
            Caption = Caption,
            Title = Title,
            Value = Value?.ToProtobuf()
        };
    }
}