namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class PieChartMediaInfo
{
    /// <inheritdoc/>
    public override string Type => "pie-chart";

    /// <inheritdoc/>
    public override MediaInfoSerializationRecord ToProtobuf()
    {
        return new MediaInfoSerializationRecord(Id.ToString(), "pie-chart")
        {
            AltText = AltText,
            Caption = Caption,
            Title = Title,
            Value = Value?.ToProtobuf()
        };
    }
}