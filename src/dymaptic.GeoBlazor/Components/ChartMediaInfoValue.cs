namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ChartMediaInfoValue
{


    /// <inheritdoc />
    public MediaInfoValueSerializationRecord ToProtobuf()
    {
        return new MediaInfoValueSerializationRecord(Id.ToString(), Fields, NormalizeField, TooltipField,
            Series?.Select(s => s.ToProtobuf()));
    }
}