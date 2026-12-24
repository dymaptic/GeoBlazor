namespace dymaptic.GeoBlazor.Components.Symbols;

public partial class LineSymbolMarker
{
    #region Property Getters
    /// <summary>
    ///     Asynchronously retrieve the current value of the Color property.
    /// </summary>
    public async Task<MapColor?> GetColor()
    {
        if (CoreJsModule is null)
        {
            return Color;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>("getJsComponent", CancellationTokenSource.Token, Id);
        if (JsComponentReference is null)
        {
            return Color;
        }

        // get the property value
#pragma warning disable BL0005
        Color = (await CoreJsModule!.InvokeAsync<MapColor?>("getProperty", CancellationTokenSource.Token, JsComponentReference, "color"))!;
#pragma warning restore BL0005
        return Color;
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Placement property.
    /// </summary>
    public async Task<LinePlacement?> GetPlacement()
    {
        if (CoreJsModule is null)
        {
            return Placement;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>("getJsComponent", CancellationTokenSource.Token, Id);
        if (JsComponentReference is null)
        {
            return Placement;
        }

        // get the property value
#pragma warning disable BL0005
        LinePlacement? placement = await CoreJsModule!.InvokeAsync<LinePlacement?>("getProperty", CancellationTokenSource.Token, JsComponentReference, "placement");
        if (placement is not null)
        {
            Placement = placement.Value;
        }
#pragma warning restore BL0005
        return Placement;
    }


    #endregion
    #region Property Setters
    /// <summary>
    ///    Asynchronously set the value of the Color property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetColor(MapColor value)
    {
#pragma warning disable BL0005
        Color = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Color)] = value;
        if (CoreJsModule is null)
        {
            return;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference>("getJsComponent", CancellationTokenSource.Token, Id);
        if (JsComponentReference is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token, JsComponentReference, "color", value);
    }

    /// <summary>
    ///    Asynchronously set the value of the Placement property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetPlacement(LinePlacement value)
    {
#pragma warning disable BL0005
        Placement = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Placement)] = value;
        if (CoreJsModule is null)
        {
            return;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference>("getJsComponent", CancellationTokenSource.Token, Id);
        if (JsComponentReference is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token, JsComponentReference, "placement", value);
    }

    /// <summary>
    ///    Asynchronously set the value of the Style property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    // The ArcGIS 5.x property is typed `LineMarkerStyle`, a subset of `LineStyle` holding the marker shapes
    // (arrow, circle, square, diamond, cross, x), so the hand-written setter follows the generated property.
    public async Task SetStyle(LineMarkerStyle value)
    {
#pragma warning disable BL0005
        Style = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Style)] = value;
        if (CoreJsModule is null)
        {
            return;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference>("getJsComponent", CancellationTokenSource.Token, Id);
        if (JsComponentReference is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token, JsComponentReference, "style", value);
    }
    #endregion
}