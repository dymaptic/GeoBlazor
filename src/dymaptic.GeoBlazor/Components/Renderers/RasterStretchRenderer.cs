namespace dymaptic.GeoBlazor.Components.Renderers;

public partial class RasterStretchRenderer
{
    /// <inheritdoc />
    public ImageryRendererType Type => ImageryRendererType.RasterStretch;


    /// <summary>
    ///     Updates the <see cref="StretchType"/> of the renderer after initial rendering.
    /// </summary>
    // The ArcGIS 5.x property is typed `RasterStretchType` (the union enum); `RendererStretchType` is the
    // older duplicate of the same member set, so the hand-written setter follows the generated property.
    public async Task SetStretchType(RasterStretchType stretchType)
    {
#pragma warning disable BL0005
        StretchType = stretchType;
#pragma warning restore BL0005
        if (CoreJsModule is null) return;

        await CoreJsModule.InvokeVoidAsync("setStretchTypeForRenderer", Id, stretchType);
    }


}