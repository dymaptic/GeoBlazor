namespace dymaptic.GeoBlazor.Serialization;

internal class MultiTypeConverter<T> : JsonConverter<T>
{
    public override T? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        // IsClass is true for abstract classes too, so an abstract base (e.g. FeatureReduction) would slip in
        // and Activator.CreateInstance(t) below would throw "Cannot create an abstract class". Only concrete,
        // instantiable subtypes are valid deserialization targets.
        Type[] possibleTypes =
        [
            .. GeoBlazorMetaData.GeoblazorTypes
                .Where(t => t.IsAssignableTo(typeof(T)) && t is { IsClass: true, IsAbstract: false })
        ];

        if (possibleTypes.Length == 0)
        {
            reader.Skip(); // Consume the object JSON
            return default;
        }
        if (possibleTypes.Length == 1)
        {
            // Deserialize using the found type
            return (T?)JsonSerializer.Deserialize(ref reader, possibleTypes[0], options);
        }

        Utf8JsonReader cloneReader = reader;

        // find the closest match based on the properties
        Dictionary<string, object?>? properties =
            JsonSerializer.Deserialize<Dictionary<string, object?>>(ref reader, options);

        if (properties is null || properties.Count == 0)
        {
            // No properties found, return null
            reader.Skip(); // Consume the object JSON
            return default;
        }

        if (properties.TryGetValue("type", out object? typeSerializedValue)
            && typeSerializedValue?.ToString() is { } typeName
            && DiscriminatorResolver.Resolve(possibleTypes, typeName) is { } discriminated)
        {
            T? resolved = (T?)JsonSerializer.Deserialize(ref cloneReader, discriminated, options);

            return PopulateExtentIfGeometry(resolved, properties, options);
        }

        var bestMatch = possibleTypes
            .Select(t => new
            {
                Type = t,
                MatchCount = t.GetProperties().Count(p => properties.ContainsKey(p.Name.ToLowerFirstChar()))
            })
            .OrderByDescending(m => m.MatchCount)
            .FirstOrDefault();

        if (bestMatch?.MatchCount > 0)
        {
            // Deserialize using the closest type
            T? resolved = (T?)JsonSerializer.Deserialize(ref cloneReader, bestMatch.Type, options);

            return PopulateExtentIfGeometry(resolved, properties, options);
        }

        // Return null if the type is not available
        reader.Skip(); // Consume the object JSON
        return default;
    }

    /// <summary>
    ///     Applies <see cref="GeometryConverter" />'s operator-extent fix-up to a geometry union result.
    /// </summary>
    /// <remarks>
    ///     A union such as <c>IGeometryWithoutMeshUnion</c> resolves its concrete type here rather than in
    ///     <see cref="GeometryConverter" />, so an operator result would otherwise arrive with a null
    ///     <see cref="Geometry.Extent" /> even though the payload carried one.
    /// </remarks>
    private static T? PopulateExtentIfGeometry(T? resolved, IDictionary<string, object?> properties,
        JsonSerializerOptions options)
    {
        if (resolved is Geometry geometry)
        {
            GeometryConverter.PopulateOperatorExtent(geometry, properties, options);
        }

        return resolved;
    }

    public override void Write(Utf8JsonWriter writer, T value, JsonSerializerOptions options)
    {
        // WriteRawValue plus the nested Serialize below start a fresh write stack, so MaxDepth and cycle
        // detection never see this recursion. The guard is what bounds it. See SerializationCycleGuard.
        if (value is not null && SerializationCycleGuard.IsAlreadyWriting(value))
        {
            writer.WriteNullValue();

            return;
        }

        using IDisposable _ = SerializationCycleGuard.Enter(value, value?.GetType().Name ?? typeof(T).Name);

        writer.WriteRawValue(JsonSerializer.Serialize(value, typeof(object),
            GeoBlazorSerialization.OptionsForNestedValue(options)));
    }
}