namespace dymaptic.GeoBlazor.Components;

/// <summary>
///     A container for placing custom html or Razor Components on top of the Map View.
/// </summary>
public partial class CustomOverlay
{
    /// <summary>
    ///     The position to place the child content over the map.
    /// </summary>
    [Parameter]
    [EditorRequired]
    [RequiredProperty]
    public OverlayPosition Position { get; set; }

    /// <summary>
    ///     The child content to place over the map.
    /// </summary>
    [Parameter]
    [RequiredProperty]
    public RenderFragment? ChildContent { get; set; }

    /// <summary>
    ///     The JavaScript runtime, used to relocate this overlay outside of the map element.
    /// </summary>
    [Inject]
    public IJSRuntime JsRuntime { get; set; } = null!;

    /// <summary>
    ///     Manages references to JavaScript modules.
    /// </summary>
    [Inject]
    public JsModuleManager JsModuleManager { get; set; } = null!;

    private string CalculatedPosition => Position switch
    {
        OverlayPosition.BottomLeft => "esri-ui-bottom-left esri-ui-corner",
        OverlayPosition.BottomRight => "esri-ui-bottom-right esri-ui-corner",
        OverlayPosition.TopLeft => "esri-ui-top-left esri-ui-corner",
        OverlayPosition.TopRight => "esri-ui-top-right esri-ui-corner",
        OverlayPosition.Manual => "",
        _ => throw new InvalidEnumArgumentException()
    };

    /// <summary>
    ///     A convenience method to force the child content to call StateHasChanged
    /// </summary>
    public void Refresh()
    {
        StateHasChanged();
    }

    /// <inheritdoc />
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        await base.OnAfterRenderAsync(firstRender);

        if (!firstRender)
        {
            return;
        }

        try
        {
            IJSObjectReference coreJsModule =
                await JsModuleManager.GetCoreJsModule(JsRuntime, CancellationToken.None);
            await coreJsModule.InvokeVoidAsync("relocateCustomOverlay", _rootElement);
        }
        catch (JSDisconnectedException)
        {
            // lost connection (page navigation)
        }
    }

    private ElementReference _rootElement;
}