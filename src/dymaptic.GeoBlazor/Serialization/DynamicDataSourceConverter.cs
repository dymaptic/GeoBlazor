namespace dymaptic.GeoBlazor.Serialization;

internal class DynamicDataSourceConverter : JsonConverter<DynamicDataSource>
{
    public override DynamicDataSource? Read(ref Utf8JsonReader reader, Type typeToConvert,
        JsonSerializerOptions options)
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

        if (temp.TryGetValue("type", out object? typeValue))
        {
            switch (typeValue?.ToString())
            {
                case "table":
                    return JsonSerializer.Deserialize<TableDataSource>(ref cloneReader, newOptions);
                case "query-table":
                    return JsonSerializer.Deserialize<QueryTableDataSource>(ref cloneReader, newOptions);
                case "raster":
                    return JsonSerializer.Deserialize<RasterDataSource>(ref cloneReader, newOptions);
                case "join-table":
                    return JsonSerializer.Deserialize<JoinTableDataSource>(ref cloneReader, newOptions);
            }
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, DynamicDataSource value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}