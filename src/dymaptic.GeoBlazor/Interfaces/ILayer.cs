namespace dymaptic.GeoBlazor.Interfaces;

/// <summary>
///     Interface for layers and sublayers.
/// </summary>
[CodeGenerationIgnore]
[JsonConverter(typeof(MultiTypeConverter<ILayer>))]
public interface ILayer : IMapComponent
{

}