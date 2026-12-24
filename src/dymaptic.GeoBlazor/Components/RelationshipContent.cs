namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class RelationshipContent : IProtobufSerializable<ContentSerializationRecord>
{
    /// <summary>
    ///     The content type discriminant. ArcGIS 5.1 documents `type: "relationship"` but no longer declares it
    ///     as a readable accessor, so the generator cannot derive the typed-group value; this supplies it.
    /// </summary>
    public override ContentType Type => ContentType.Relationship;

    /// <inheritdoc/>
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            Description = Description,
            DisplayCount = DisplayCount,
            // The ArcGIS 5.x property is the `list`-only enum; the protobuf field stays a wire string.
            DisplayType = DisplayType?.ToWireValue(),
            OrderByFields = OrderByFields?.Select(r => r.ToProtobuf()).ToArray(),
            RelationshipId = RelationshipId,
            Title = Title
        };
    }
}