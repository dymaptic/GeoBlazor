namespace dymaptic.GeoBlazor.Components.Renderers;

[JsonConverter(typeof(RendererConverter))]
public abstract partial class Renderer
{
    /// <summary>
    ///     The subclass Renderer type
    /// </summary>
    public abstract RendererType Type { get; }

}