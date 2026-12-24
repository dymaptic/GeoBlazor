namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     The text a <see cref="Functions.PopupTemplateTitleFunction" /> resolves to. ArcGIS takes a bare string for
///     <see cref="Components.Popups.PopupTemplate.Title" />, so this record writes <see cref="Text" /> as that value
///     rather than as a wrapper object carrying it.
/// </summary>
/// <remarks>
///     The ArcGIS type behind it is the alias <c>PopupTemplateTitleResolved = string</c>, so text is the only arm.
///     Its content counterpart, <see cref="PopupTemplateContentResolved" />, is generated because its ArcGIS
///     declaration is a real union. This one stays hand-written: the generator never emits a record for an alias to
///     a primitive, and <see cref="Components.PopupTemplateTitle" /> keeps its <c>string</c> arm.
/// </remarks>
[CodeGenerationIgnore]
[JsonConverter(typeof(UnionConverter<PopupTemplateTitleResolved>))]
public partial record PopupTemplateTitleResolved : IPopupTemplateTitleFunctionValue
{
    /// <summary>
    ///     Creates a title that holds the given text.
    /// </summary>
    /// <param name="text">
    ///     The text ArcGIS displays as the popup title.
    /// </param>
    public PopupTemplateTitleResolved(string text)
    {
        Text = text;
    }

    /// <summary>
    ///     The text this title holds.
    /// </summary>
    public string Text { get; init; }

    /// <summary>
    ///     Implicit conversion between <see cref="string" /> and <see cref="PopupTemplateTitleResolved" />, so a
    ///     title function can return its text directly.
    /// </summary>
    /// <param name="text">
    ///     The text to use as the value.
    /// </param>
    public static implicit operator PopupTemplateTitleResolved(string text) => new(text);
}
