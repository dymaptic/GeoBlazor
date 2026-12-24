namespace dymaptic.GeoBlazor.Events;

/// <summary>
///     Custom return event from the <see cref="MapRenderRoot.OnJsViewLayerViewCreate" /> event.
/// </summary>
/// <param name="Layer">
///     A deserialized copy of the <see cref="Layer" /> object.
/// </param>
/// <param name="LayerView">
///     A deserialized copy of the <see cref="LayerView" /> object.
/// </param>
/// <param name="IsBasemapLayer">
///     A boolean value indicating whether the Layer is a basemap layer.
/// </param>
/// <param name="IsReferenceLayer">
///     A boolean value indicating whether the Layer is a reference layer in the basemap.
/// </param>
public record LayerViewCreateInternalEvent(Layer? Layer, LayerView? LayerView,
    bool IsBasemapLayer, bool IsReferenceLayer);