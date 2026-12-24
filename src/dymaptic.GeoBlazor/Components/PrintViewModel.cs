namespace dymaptic.GeoBlazor.Components;

public partial class PrintViewModel
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.printviewmodel#printviewmodel.applytemplate-method">GeoBlazor Docs</a>
    ///     Applies the specified print template to the `templateOptions` property.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Print-PrintViewModel.html#applyTemplate">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="template">
    ///     The <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Print-CustomTemplate.html">CustomTemplate</a> will be applied.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task ApplyTemplate(CustomTemplate template)
    {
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

        if (AbortManager is null || AbortManager.Disposed)
        {
            AbortManager = new AbortManager(CoreJsModule);
        }


        await JsComponentReference!.InvokeVoidJsMethod(
            nameof(ApplyTemplate), nameof(PrintViewModel),
            CancellationTokenSource.Token,
            template);
    }
}