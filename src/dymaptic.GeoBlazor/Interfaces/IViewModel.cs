namespace dymaptic.GeoBlazor.Interfaces;

/// <summary>
///     Convenience interface for managing view models for layers and widgets.
/// </summary>
[JsonConverter(typeof(MultiTypeConverter<IViewModel>))]
[CodeGenerationIgnore]
public interface IViewModel : IMapComponent
{

}