using System.Collections;

namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class PopupTemplateContent : IProtobufSerializable<PopupTemplateContentSerializationRecord>,
    IEnumerable<Content>
{


    /// <summary>
    ///     Creates popup content that ArcGIS resolves by calling back into .NET for each feature.
    /// </summary>
    public static PopupTemplateContent FromFunction(PopupTemplateContentFunction function) =>
        new()
        {
            OnPopupTemplateContentPopupTemplateContentFunction = function
        };

    // These are factories rather than constructors on purpose. A root-file constructor, even one marked
    // [CodeGenerationIgnore], stops the generator emitting its own parameterized constructor for this type,
    // which leaves the generated union-conversion operators with no overload to bind and breaks the build
    // (CS1739). Factory methods are untouched by RoslynUtilities.RemoveConstructorsAndComments.

    /// <summary>
    ///     Creates content that holds a single popup element.
    /// </summary>
    public static PopupTemplateContent FromContent(Content content) =>
        new()
        {
            PopupTemplateContentContentCollection = [content]
        };

    /// <summary>
    ///     Creates content that holds a text value.
    /// </summary>
    public static PopupTemplateContent FromText(string text) =>
        new()
        {
            PopupTemplateContentString = text
        };

    /// <summary>
    ///     Creates content that holds a rendered element reference.
    /// </summary>
    public static PopupTemplateContent FromElement(ElementReference element) =>
        new()
        {
            PopupTemplateContentElementReference = element
        };



    /// <summary>
    ///     The popup elements this content holds, when it was built from elements.
    /// </summary>
    public IReadOnlyList<Content>? Contents => PopupTemplateContentContentCollection;

    /// <summary>
    ///     The text this content holds, when it was built from text.
    /// </summary>
    public string? Text => PopupTemplateContentString;

    /// <summary>
    ///     The element reference this content holds, when it was built from an element.
    /// </summary>
    public ElementReference? Element => PopupTemplateContentElementReference;

    /// <summary>
    ///     True when ArcGIS resolves this content by calling back into .NET.
    /// </summary>
    public bool HasFunction => HasPopupTemplateContentPopupTemplateContentFunction;

    /// <summary>
    ///     Adds a popup element. Collection expressions (<c>Content = [ new TextContent() ]</c>) and collection
    ///     initializers use this, so the wrapper needs no separate mutable list property.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    ///     Thrown when the content already holds text, an element, or a callback. A union holds one value at a
    ///     time; mixing them would leave ArcGIS to pick one arbitrarily.
    /// </exception>
    public void Add(Content content)
    {
        if (PopupTemplateContentString is not null
            || PopupTemplateContentElementReference is not null
            || HasFunction)
        {
            throw new InvalidOperationException(
                "PopupTemplateContent already holds text, an element reference, or a callback, so no popup "
                + "element can be added. Use the implicit conversions or FromFunction to replace the value "
                + "instead.");
        }

        PopupTemplateContentContentCollection = [.. (PopupTemplateContentContentCollection ?? []), content];
    }

    /// <inheritdoc />
    public IEnumerator<Content> GetEnumerator() => (Contents ?? []).GetEnumerator();

    IEnumerator IEnumerable.GetEnumerator() => GetEnumerator();

    /// <inheritdoc />
    public PopupTemplateContentSerializationRecord ToProtobuf()
    {
        return new PopupTemplateContentSerializationRecord(
            PopupTemplateContentContentCollection?.Select(c => ((IContent)c).ToProtobuf()), HasFunction)
        {
            Id = Id.ToString(),
            ElementReferenceId = PopupTemplateContentElementReference?.Id,
            ContentString = PopupTemplateContentString
        };
    }
}