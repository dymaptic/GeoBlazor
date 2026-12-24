namespace dymaptic.GeoBlazor.Model;

public partial record PopupTemplateContentCreator
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     Creates a creator that ArcGIS renders as text.
    /// </summary>
    public static PopupTemplateContentCreator FromCreated(string htmlOrText) =>
        new(popupTemplateContentCreatorString: htmlOrText);

    /// <summary>
    ///     Creates a creator that ArcGIS renders as the given element.
    /// </summary>
    public static PopupTemplateContentCreator FromCreated(ElementReference element) =>
        new(popupTemplateContentCreatorElementReference: element);

    /// <summary>
    ///     Creates a creator that ArcGIS resolves by calling back into .NET for each feature.
    /// </summary>
    public static PopupTemplateContentCreator FromFunction(PopupTemplateContentCreatorFunction function) =>
        new(onPopupTemplateContentCreatorPopupTemplateContentCreatorFunction: function);

    // The generated partial already declares the implicit conversion from string, which is the common case
    // for CustomContent.Creator.

    /// <summary>
    ///     The text this creator holds, when it was built from text.
    /// </summary>
    public string? Created => PopupTemplateContentCreatorString;

    /// <summary>
    ///     True when ArcGIS resolves this creator by calling back into .NET.
    /// </summary>
    public bool HasFunction => HasPopupTemplateContentCreatorPopupTemplateContentCreatorFunction;
}