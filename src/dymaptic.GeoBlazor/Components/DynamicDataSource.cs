namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(DynamicDataSourceConverter))]
public abstract partial class DynamicDataSource : MapComponent
{
    /// <summary>
    ///     The name of the data source type.
    /// </summary>
    public abstract DynamicDataSourceType Type { get; }
}