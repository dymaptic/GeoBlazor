namespace dymaptic.GeoBlazor.Components;

public partial class SliderViewModel
{
    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.sliderviewmodel#sliderviewmodel.getbounds-method">GeoBlazor Docs</a>
    ///     Returns the effective bounds of the slider.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Slider-SliderViewModel.html#getBounds">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<Bounds?> GetBounds()
    {
        if (CoreJsModule is null)
        {
            return null;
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
            return null;
        }
        
        Bounds? result = await JsComponentReference.InvokeJsMethod<Bounds?>(nameof(GetBounds),
            nameof(SliderViewModel), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token);

        return result;
    }

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.sliderviewmodel#sliderviewmodel.getlabelforvalue-method">GeoBlazor Docs</a>
    ///     Returns the formatted label for a provided value.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Slider-SliderViewModel.html#getLabelForValue">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="value">
    ///     The value from which to retrieve a formatted label.
    /// </param>
    /// <param name="type">
    ///     The label type.
    /// </param>
    /// <param name="index">
    ///     The index of the label.
    /// </param>
    [ArcGISMethod]
    [SerializedMethod]
    public async Task<string?> GetLabelForValue(double? value = null,
        SliderType? type = null,
        int? index = null)
    {
        if (CoreJsModule is null)
        {
            return null;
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
            return null;
        }
        
        string? result = await JsComponentReference.InvokeJsMethod<string?>(nameof(GetLabelForValue),
            nameof(SliderViewModel), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token,
            value,
            type,
            index);

        return result;
    }
}