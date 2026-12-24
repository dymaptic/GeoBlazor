namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class ChartMediaInfoValueSeries : IProtobufSerializable<ChartMediaInfoValueSeriesSerializationRecord>
{
    /// <summary>
    ///     Constructor for use in C# code.
    /// </summary>
    [CodeGenerationIgnore]
    public ChartMediaInfoValueSeries(string? fieldName = null, string? tooltip = null, double? value = null)
    {
#pragma warning disable BL0005
        FieldName = fieldName;
        Tooltip = tooltip;
        Value = value;
#pragma warning restore BL0005
    }


    /// <inheritdoc />
    public ChartMediaInfoValueSeriesSerializationRecord ToProtobuf()
    {
        return new ChartMediaInfoValueSeriesSerializationRecord(Id.ToString(), FieldName, Tooltip, Value);
    }
}