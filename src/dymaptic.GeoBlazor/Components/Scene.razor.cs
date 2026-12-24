namespace dymaptic.GeoBlazor.Components;

public partial class Scene
{
    /// <summary>
    ///     The Z-Index (elevation, in meters) of the camera position over the scene, applied with
    ///     <see cref="MapRenderRoot.Latitude" /> and <see cref="MapRenderRoot.Longitude" /> when the scene renders.
    /// </summary>
    /// <remarks>
    ///     <see cref="Tilt" /> and <see cref="ZIndex" /> mirror the same parameters on <see cref="Views.SceneView" />, so
    ///     markup moves between the two authoring styles unchanged. Set <see cref="Camera" /> instead for full control
    ///     of the observation point.
    /// </remarks>
    [Parameter]
    public double? ZIndex { get; set; }

    /// <summary>
    ///     The tilt of the camera in degrees with respect to the surface as projected down from the camera position.
    /// </summary>
    [Parameter]
    public double? Tilt { get; set; }

    /// <inheritdoc />
    protected override bool RendersNavigationToggleControl => true;

    /// <inheritdoc />
    protected override void ApplyViewState(double? rotation, double? tilt)
    {
        Tilt = tilt;
        ZIndex = Center?.Z;
    }

    /// <inheritdoc />
    protected override void ApplyViewState(ViewExtentUpdate change)
    {
        Tilt = change.Tilt;
        ZIndex = change.Center?.Z;
    }

    /// <inheritdoc />
    /// <remarks>
    ///     A scene has no rotation, so this replaces the base <see cref="Map" /> arguments rather than adding to them.
    /// </remarks>
    protected override void ApplyExtraBuildArgs(IDictionary<string, object?> arguments)
    {
        arguments["tilt"] = Tilt;
        arguments["zIndex"] = ZIndex;
    }
}
