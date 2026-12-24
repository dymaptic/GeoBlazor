namespace dymaptic.GeoBlazor.Serialization;

internal class GeometryConverter : JsonConverter<Geometry>
{
    public override Geometry? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var newOptions = new JsonSerializerOptions(options)
        {
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
        };

        Utf8JsonReader cloneReader = reader;

        if (JsonSerializer.Deserialize<Dictionary<string, object?>>(ref reader, newOptions) is not
            IDictionary<string, object?> temp)
        {
            return null;
        }

        Geometry? geometry = null;

        if (temp.TryGetValue("type", out object? typeValue))
        {
            switch (typeValue?.ToString())
            {
                case "extent":
                    geometry = JsonSerializer.Deserialize<Extent>(ref cloneReader, newOptions);
                    break;
                case "point":
                    geometry = JsonSerializer.Deserialize<Point>(ref cloneReader, newOptions);
                    break;
                case "polygon":
                    geometry = JsonSerializer.Deserialize<Polygon>(ref cloneReader, newOptions);
                    break;
                case "polyline":
                    geometry = JsonSerializer.Deserialize<Polyline>(ref cloneReader, newOptions);
                    break;
                case "multipoint":
                    geometry = JsonSerializer.Deserialize<Multipoint>(ref cloneReader, newOptions);
                    break;
            }
        }

        if (geometry is null)
        {
            if (temp.ContainsKey("rings"))
            {
                geometry = JsonSerializer.Deserialize<Polygon>(ref cloneReader, newOptions);
            }
            else if (temp.ContainsKey("paths"))
            {
                geometry = JsonSerializer.Deserialize<Polyline>(ref cloneReader, newOptions);
            }
            else if (temp.ContainsKey("latitude") || temp.ContainsKey("x"))
            {
                geometry = JsonSerializer.Deserialize<Point>(ref cloneReader, newOptions);
            }
            else if (temp.ContainsKey("xmax"))
            {
                geometry = JsonSerializer.Deserialize<Extent>(ref cloneReader, newOptions);
            }
        }

        // Operator results (e.g. Union) send a computed `extent`, but deserializing the concrete
        // geometry type does not carry the nested Extent through; populate it explicitly so callers
        // (e.g. map.GoTo(extent)) get a usable Extent.
        if (geometry is not null)
        {
            PopulateOperatorExtent(geometry, temp, newOptions);
        }

        return geometry;
    }

    /// <summary>
    ///     Carries an operator result's computed <c>extent</c> onto the geometry it belongs to.
    /// </summary>
    /// <remarks>
    ///     Shared with <see cref="MultiTypeConverter{T}" />, which resolves a geometry union such as
    ///     <c>IGeometryWithoutMeshUnion</c> by choosing a concrete type directly. Without this, an operator that
    ///     returns a union produces a geometry whose <see cref="Geometry.Extent" /> is null even though the payload
    ///     carried one.
    /// </remarks>
    internal static void PopulateOperatorExtent(Geometry geometry, IDictionary<string, object?> properties,
        JsonSerializerOptions options)
    {
        if (geometry is Extent || geometry.Extent is not null)
        {
            return;
        }

        if (properties.TryGetValue("extent", out object? extentValue)
            && extentValue is JsonElement { ValueKind: JsonValueKind.Object } extentElement)
        {
            geometry.Extent = extentElement.Deserialize<Extent>(options);
        }
    }

    public override void Write(Utf8JsonWriter writer, Geometry value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}