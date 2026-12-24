namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class TextContent
{

    /// <summary>
    ///     Implicit conversion operator to allow a string to be used as a TextContent in C# code.
    /// </summary>
    [CodeGenerationIgnore]
    public static implicit operator TextContent(string text) => new(text);

    /// <inheritdoc/>
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            Text = Text
        };
    }
}