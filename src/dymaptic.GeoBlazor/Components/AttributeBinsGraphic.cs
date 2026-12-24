namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class AttributeBinsGraphic
{


    /// <inheritdoc />
    public override GraphicSerializationRecord ToProtobuf()
    {
        // TODO: in future version, make this dictionary support other types
        string stringType = typeof(string).ToString();
        return new GraphicSerializationRecord(Id.ToString(), Geometry?.ToProtobuf(), Symbol?.ToProtobuf(),
            PopupTemplate?.ToProtobuf(), Attributes.ToProtobufArray(), Visible, AggregateGeometries,
            Origin?.ToProtobuf(), LayerId?.ToString(), ViewId?.ToString())
        {
            StackedAttributes = StackedAttributes?
                .SelectMany(d => d)
                .Select(kv => new AttributeSerializationRecord(kv.Key, kv.Value, stringType))
                .ToArray()
        };
    }
}