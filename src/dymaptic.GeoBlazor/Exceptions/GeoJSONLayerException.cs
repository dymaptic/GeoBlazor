namespace dymaptic.GeoBlazor.Exceptions;

/// <summary>
///     Thrown when a <see cref="Components.Layers.GeoJSONLayer" /> cannot parse its GeoJSON content.
/// </summary>
/// <param name="message">
///     A description of what could not be parsed.
/// </param>
public class GeoJSONLayerException(string message) : Exception(message);