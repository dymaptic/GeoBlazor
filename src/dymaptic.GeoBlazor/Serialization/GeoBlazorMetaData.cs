namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Provides metadata about GeoBlazor types for serialization and reflection purposes.
/// </summary>
public static class GeoBlazorMetaData
{
    /// <summary>
    ///     All types from the GeoBlazor assembly.
    /// </summary>
    /// <remarks>
    ///     Deserialization picks its candidate types from this list, and <see cref="DiscriminatorResolver" /> prefers
    ///     the deepest subclass.
    /// </remarks>
    public static Type[] GeoblazorTypes
    {
        get
        {
            field ??= [.. typeof(GeoBlazorMetaData).Assembly.GetTypes()];

            return field;
        }
    }
}