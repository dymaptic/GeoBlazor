namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(ImageryRendererConverter))]
public partial interface IImageryRenderer
{
    /// <summary>
    ///     The type of renderer.
    /// </summary>
    public ImageryRendererType Type { get; }
}