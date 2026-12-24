namespace dymaptic.GeoBlazor.Serialization;

internal class UnionConverter<T> : JsonConverter<T>
{
    public override T? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        PropertyInfo[] propertyInfos = typeToConvert.GetProperties();

        if (reader.TokenType == JsonTokenType.StartObject)
        {
            return HandleObject(ref reader, typeToConvert, options, propertyInfos);
        }

        if (reader.TokenType == JsonTokenType.StartArray)
        {
            return HandleArray(ref reader, typeToConvert, options, propertyInfos);
        }

        // A scalar arm: the value is a bare string, number or boolean, written into the one property that
        // can hold it.
        T instance = CreateUnion(typeToConvert)!;

        switch (reader.TokenType)
        {
            case JsonTokenType.String:
            {
                PropertyInfo? stringProp = propertyInfos.FirstOrDefault(pi =>
                    pi.SetMethod is not null && IsArmType(pi.PropertyType, typeof(string)));

                if (stringProp is not null)
                {
                    stringProp.SetValue(instance, reader.GetString());

                    return instance;
                }

                break;
            }
            case JsonTokenType.Number:
            {
                PropertyInfo? doubleProp = propertyInfos.FirstOrDefault(pi =>
                    pi.SetMethod is not null && IsArmType(pi.PropertyType, typeof(double)));

                if (doubleProp is not null)
                {
                    doubleProp.SetValue(instance, reader.GetDouble());

                    return instance;
                }

                PropertyInfo? intProp = propertyInfos.FirstOrDefault(pi =>
                    pi.SetMethod is not null && IsArmType(pi.PropertyType, typeof(int)));

                if (intProp is not null)
                {
                    intProp.SetValue(instance, reader.GetInt32());

                    return instance;
                }

                break;
            }
            case JsonTokenType.True:
            case JsonTokenType.False:
            {
                PropertyInfo? boolProp = propertyInfos.FirstOrDefault(pi =>
                    pi.SetMethod is not null && IsArmType(pi.PropertyType, typeof(bool)));

                if (boolProp is not null)
                {
                    boolProp.SetValue(instance, reader.GetBoolean());

                    return instance;
                }

                break;
            }
        }

        // no properties were set
        return default;
    }

    /// <summary>
    ///     True when the property's type is <paramref name="type" />, or that type's nullable form. A generated union
    ///     declares every arm nullable, so `double? Number` is how a union writes its numeric arm. A reference-typed
    ///     arm needed no help - a `string?` property is `string` at runtime - but matching only `double` left the
    ///     numeric, integer and boolean arms unset, so a scalar value read back as null and a round trip re-emitted
    ///     nothing.
    /// </summary>
    private static bool IsArmType(Type propertyType, Type type)
    {
        return propertyType == type || Nullable.GetUnderlyingType(propertyType) == type;
    }

    /// <summary>
    ///     Creates the union instance a reader fills. A generated union declares one constructor with every arm
    ///     optional, and C# does not turn that into a parameterless constructor, so <see cref="Activator" /> cannot
    ///     use it: every scalar arm of every generated union threw <see cref="MissingMethodException" /> on read.
    ///     The uninitialized object is the same instance the object path already fell back to, and the reader writes
    ///     exactly one arm.
    /// </summary>
    private static T CreateUnion(Type typeToConvert)
    {
        return typeToConvert.GetConstructor(Type.EmptyTypes) is not null
            ? (T)Activator.CreateInstance(typeToConvert)!
            : (T)System.Runtime.CompilerServices.RuntimeHelpers.GetUninitializedObject(typeToConvert);
    }

    /// <summary>
    ///     Reads an array-valued union. Every element is one of the collection arm's candidate types, and the
    ///     reader is on the StartArray token when this is called and on EndArray when it returns.
    ///
    ///     This has to be entered from <see cref="Read" /> rather than from the scalar path's loop: the loop's
    ///     first Read advances past StartArray and reaches the first element, so an in-loop StartArray case never
    ///     matches and the element is handled as a whole object.
    /// </summary>
    private T? HandleArray(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options,
        PropertyInfo[] propertyInfos)
    {
        PropertyInfo? collection = propertyInfos
            .Where(p => p.SetMethod is not null)
            .FirstOrDefault(IsCollectionArm);

        if (collection is null)
        {
            reader.Skip();

            return default;
        }

        Type elementType = collection.PropertyType.IsArray
            ? collection.PropertyType.GetElementType()!
            : collection.PropertyType.GenericTypeArguments[0];

        UnionCandidate[] candidates = GeoBlazorMetaData.GeoblazorTypes
            .Where(t => t != typeToConvert
                && t is { IsAbstract: false, IsInterface: false, ContainsGenericParameters: false }
                && elementType.IsAssignableFrom(t))
            .Select(t => new UnionCandidate(t, collection))
            .ToArray();

        List<object?> values = [];

        while (reader.Read() && reader.TokenType != JsonTokenType.EndArray)
        {
            switch (reader.TokenType)
            {
                case JsonTokenType.StartObject:
                {
                    UnionCandidate? candidate = ResolveCandidate(ref reader, options, candidates);

                    if (candidate is null)
                    {
                        reader.Skip();
                    }
                    else
                    {
                        values.Add(JsonSerializer.Deserialize(ref reader, candidate.Type, options));
                    }

                    break;
                }
                case JsonTokenType.String:
                    values.Add(reader.GetString());

                    break;
                case JsonTokenType.Number:
                    values.Add(elementType == typeof(int) ? reader.GetInt32() : reader.GetDouble());

                    break;
                case JsonTokenType.True:
                case JsonTokenType.False:
                    values.Add(reader.GetBoolean());

                    break;
                default:
                    reader.Skip();

                    break;
            }
        }

        T instance = CreateUnion(typeToConvert)!;

        try
        {
            SetCollectionValue(instance, collection, values);
        }
        catch (Exception ex) when (ex is ArgumentException
                                   || (ex is TargetInvocationException { InnerException: ArgumentException }))
        {
            // The arm validates what it is given - a range is a [min, max] pair - and a service can send a shape
            // the declaration does not admit. PropertyInfo.SetValue wraps the arm's ArgumentException in
            // TargetInvocationException, which is why both forms are caught. Skipping the value matches the rest of
            // this converter, which tolerates an unknown discriminator and an array with no collection arm rather
            // than failing the whole read: one malformed entry must not take the layer's raster info down with it.
        }

        return instance;
    }

    /// <summary>
    ///     True when the arm can hold the elements of an array-valued union. <see cref="Nullable{T}" /> is a generic
    ///     type with one type argument, so a nullable scalar arm (<c>double? Number</c>) would otherwise be picked as
    ///     the collection arm and every element was then written into it, throwing
    ///     <see cref="ArgumentException" /> for an array-valued payload.
    /// </summary>
    private static bool IsCollectionArm(PropertyInfo property)
    {
        Type propertyType = property.PropertyType;

        return propertyType.IsArray
            || (propertyType is { IsGenericType: true } && Nullable.GetUnderlyingType(propertyType) is null
                && propertyType.GenericTypeArguments.Length == 1);
    }

    /// <summary>
    ///     Sets a collection property from the values gathered while reading an array. The gathered list is
    ///     <see cref="object" />-typed, so it has to be rebuilt as the property's own element type before it can
    ///     be assigned to a typed collection or array.
    /// </summary>
    private static void SetCollectionValue(object instance, PropertyInfo property, List<object?> values)
    {
        Type propertyType = property.PropertyType;
        Type elementType = propertyType.IsArray
            ? propertyType.GetElementType()!
            : propertyType.GenericTypeArguments[0];

        if (propertyType.IsArray)
        {
            Array array = Array.CreateInstance(elementType, values.Count);

            for (int i = 0; i < values.Count; i++)
            {
                array.SetValue(values[i], i);
            }

            property.SetValue(instance, array);

            return;
        }

        IList typed = (IList)Activator.CreateInstance(typeof(List<>).MakeGenericType(elementType))!;

        foreach (object? value in values)
        {
            typed.Add(value);
        }

        property.SetValue(instance, typed);
    }

    /// <summary>
    ///     Chooses the candidate for the object at the reader's current position, leaving the reader on its
    ///     StartObject token. Probing reads a copy of the reader, so the caller still deserializes from an
    ///     untouched one, and a discriminator that throws falls through to property matching instead of failing
    ///     the whole conversion.
    /// </summary>
    private static UnionCandidate? ResolveCandidate(ref Utf8JsonReader reader, JsonSerializerOptions options,
        UnionCandidate[] candidates)
    {
        if (candidates.Length == 0)
        {
            return null;
        }

        if (candidates.Length == 1)
        {
            return candidates[0];
        }

        Utf8JsonReader probeReader = reader;

        // find the closest match based on the properties. The probe reads a document rather than a
        // `Dictionary<string, object>`: the caller's options may carry ReferenceHandler.Preserve, whose
        // metadata is not valid for a dictionary (`$values` on a preserved collection throws before any
        // candidate can be matched) and whose converters are not needed here. A JsonElement borrows the
        // document's memory and is dead once the document is disposed, so only the property names and the
        // discriminator's text are copied out. Names are compared case-insensitively, which is what the
        // callers' PropertyNameCaseInsensitive option gave the dictionary probe.
        HashSet<string> propertyNames = new(StringComparer.OrdinalIgnoreCase);
        string? discriminatorValue = null;

        using (JsonDocument probe = JsonDocument.ParseValue(ref probeReader))
        {
            if (probe.RootElement.ValueKind == JsonValueKind.Object)
            {
                foreach (JsonProperty property in probe.RootElement.EnumerateObject())
                {
                    // System.Text.Json's reference metadata ($id, $ref, $values, $type) belongs to no candidate
                    // and must not count toward a match.
                    if (property.Name.StartsWith('$'))
                    {
                        continue;
                    }

                    propertyNames.Add(property.Name);

                    if (property.Name.Equals("type", StringComparison.OrdinalIgnoreCase))
                    {
                        discriminatorValue = property.Value.ValueKind == JsonValueKind.String
                            ? property.Value.GetString()
                            : property.Value.ToString();
                    }
                }
            }
        }

        if (propertyNames.Count == 0)
        {
            return null;
        }

        if (discriminatorValue is not null)
        {
            Type? discriminated = null;

            try
            {
                discriminated = DiscriminatorResolver.Resolve(candidates.Select(c => c.Type).ToArray(),
                    discriminatorValue);
            }
            catch (Exception)
            {
                // A discriminator that cannot be resolved must not fail the whole conversion; fall through
                // to property matching below.
            }

            if (discriminated is not null)
            {
                return candidates.First(c => c.Type == discriminated);
            }
        }

        var bestMatch = candidates
            .Select(candidate => new
            {
                Candidate = candidate,
                MatchCount = candidate.Type.GetProperties()
                    .Count(p => propertyNames.Contains(p.Name.ToLowerFirstChar()))
            })
            .OrderByDescending(m => m.MatchCount)
            .FirstOrDefault();

        return bestMatch?.MatchCount > 0 ? bestMatch.Candidate : null;
    }

    private T? HandleObject(ref Utf8JsonReader reader, Type typeToConvert,
        JsonSerializerOptions options, PropertyInfo[] propertyInfos)
    {
        // ReferenceHandler.Preserve writes a collection as `{ "$id": "...", "$values": [ ... ] }`, so a
        // union-typed collection arm arrives here as an object rather than an array. Peek on a copy of the
        // reader, then land the real reader on the array's StartArray token and reuse the array path, which
        // already knows how to fill the union's collection property. The array path stops on the array's
        // EndArray, so the wrapper's own EndObject is consumed here; without that, System.Text.Json reports
        // that the converter read too little for the value it was given.
        int wrapperDepth = reader.CurrentDepth;
        Utf8JsonReader preservedProbe = reader;

        if (TryAdvanceToPreservedValues(ref preservedProbe))
        {
            TryAdvanceToPreservedValues(ref reader);

            T? preservedResult = HandleArray(ref reader, typeToConvert, options, propertyInfos);

            while (reader.Read())
            {
                if (reader.TokenType == JsonTokenType.EndObject && reader.CurrentDepth == wrapperDepth)
                {
                    break;
                }
            }

            return preservedResult;
        }

        UnionCandidate[] candidates = propertyInfos
            .Where(p => p.SetMethod is not null)
            .SelectMany(p => GeoBlazorMetaData.GeoblazorTypes
                .Where(t => t != typeToConvert
                    && t is { IsAbstract: false, IsInterface: false, ContainsGenericParameters: false }
                    && p.PropertyType.IsAssignableFrom(t))
                .Select(t => new UnionCandidate(t, p)))
            .GroupBy(c => c.Type)
            .Select(g => g.First())
            .ToArray();

        UnionCandidate? candidate = ResolveCandidate(ref reader, options, candidates);

        if (candidate is null)
        {
            reader.Skip();

            return default;
        }

        return DeserializeCandidate(ref reader, candidate, typeToConvert, options);
    }

    private static T? DeserializeCandidate(ref Utf8JsonReader reader, UnionCandidate candidate, Type typeToConvert,
        JsonSerializerOptions options)
    {
        object? value = JsonSerializer.Deserialize(ref reader, candidate.Type, options);
        if (value is null)
        {
            return default;
        }

        T instance = CreateUnion(typeToConvert)!;
        candidate.Property.SetValue(instance, value);

        return instance;
    }

    private sealed record UnionCandidate(Type Type, PropertyInfo Property);

    /// <summary>
    ///     Moves the reader onto the StartArray token of a preserved collection's <c>$values</c> property,
    ///     returning false when the object is not one. Only a direct child counts, so a nested object's own
    ///     metadata cannot match, and a <c>$ref</c> reference (which carries no values) is left to the caller.
    /// </summary>
    private static bool TryAdvanceToPreservedValues(ref Utf8JsonReader reader)
    {
        if (reader.TokenType != JsonTokenType.StartObject)
        {
            return false;
        }

        int wrapperDepth = reader.CurrentDepth;

        while (reader.Read())
        {
            if (reader.TokenType == JsonTokenType.EndObject && reader.CurrentDepth == wrapperDepth)
            {
                return false;
            }

            if (reader.TokenType == JsonTokenType.PropertyName
                && reader.CurrentDepth == wrapperDepth + 1
                && reader.ValueTextEquals("$values")
                && reader.Read()
                && reader.TokenType == JsonTokenType.StartArray)
            {
                return true;
            }
        }

        return false;
    }

    public override void Write(Utf8JsonWriter writer, T value, JsonSerializerOptions options)
    {
        PropertyInfo[] propertyInfos = typeof(T).GetProperties(BindingFlags.Instance | BindingFlags.Public);
        foreach (PropertyInfo prop in propertyInfos)
        {
            if (prop.GetValue(value) is { } propVal)
            {
                writer.WriteRawValue(JsonSerializer.Serialize(propVal, prop.PropertyType,
                    GeoBlazorSerialization.OptionsForNestedValue(options)));
                return;
            }
        }

        // if no properties were set, write null
        writer.WriteNullValue();
    }
}