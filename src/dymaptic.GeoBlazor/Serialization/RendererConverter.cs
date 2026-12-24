namespace dymaptic.GeoBlazor.Serialization;

internal class RendererConverter : JsonConverter<Renderer>
{
    public override Renderer? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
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
                case "simple":
                    return JsonSerializer.Deserialize<SimpleRenderer>(ref cloneReader, newOptions);
                case "unique-value":
                    return JsonSerializer.Deserialize<UniqueValueRenderer>(ref cloneReader, newOptions);
                case "class-breaks":
                    return JsonSerializer.Deserialize<ClassBreaksRenderer>(ref cloneReader, newOptions);
                case "dictionary":
                    return JsonSerializer.Deserialize<DictionaryRenderer>(ref cloneReader, newOptions);
                case "dot-density":
                    return JsonSerializer.Deserialize<DotDensityRenderer>(ref cloneReader, newOptions);
                case "heatmap":
                    return JsonSerializer.Deserialize<HeatmapRenderer>(ref cloneReader, newOptions);
                case "pie-chart":
                    return JsonSerializer.Deserialize<PieChartRenderer>(ref cloneReader, newOptions);
                case null:
                    return null;
            }
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, Renderer value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}