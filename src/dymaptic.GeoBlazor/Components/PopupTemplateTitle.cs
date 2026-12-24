namespace dymaptic.GeoBlazor.Components;

public partial class PopupTemplateTitle
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Creates a title that ArcGIS resolves by calling back into .NET for each feature.
    /// </summary>
    public static PopupTemplateTitle FromFunction(PopupTemplateTitleFunction function) =>
        new(onPopupTemplateTitlePopupTemplateTitleFunction: function);

    /// <summary>
    ///     The text this title holds. The generated implicit conversion from <see cref="string" /> sets it.
    /// </summary>
    public string? Text => PopupTemplateTitlePopupTemplateTitleResolved;

    /// <summary>
    ///     True when ArcGIS resolves this title by calling back into .NET.
    /// </summary>
    public bool HasFunction => HasPopupTemplateTitlePopupTemplateTitleFunction;
}