namespace dymaptic.GeoBlazor.Components;

public partial class LocatorSearchSource
{
    /// <inheritdoc/>
    public override SearchSourceType Type => SearchSourceType.Locator;

    /// <summary>
    ///     The preferred language for reverse geocoded results, when the locator service supports that language
    ///     at the geocoded location. A <c>null</c> value asks ArcGIS for the default language of the geocoded
    ///     country.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Search/LocatorSearchSource/#language">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <remarks>
    ///     Hand-written because <c>CustomGenerationRules.json</c> lists this member under
    ///     <c>CustomPropertiesToNotChange</c>, so the generator leaves the declaration to this file.
    /// </remarks>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public string? Language { get; set; }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Language property.
    /// </summary>
    public async Task<string?> GetLanguage()
    {
        if (CoreJsModule is null)
        {
            return Language;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return Language;
        }

        // get the property value
        string? result = await JsComponentReference.InvokeJsMethod<string?>(
            GeoBlazorSerialization.GET_PROPERTY, nameof(LocatorSearchSource), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token, "language");
        if (result is not null)
        {
#pragma warning disable BL0005
            Language = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Language)] = Language;
        }

        return Language;
    }

    /// <summary>
    ///    Asynchronously set the value of the Language property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetLanguage(string? value)
    {
#pragma warning disable BL0005
        Language = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Language)] = value;

        if (CoreJsModule is null)
        {
            return;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token,
            JsComponentReference, "language", value);
    }
}