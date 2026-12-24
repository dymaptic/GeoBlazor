namespace dymaptic.GeoBlazor.Serialization;

internal class ImageryRendererConverter : JsonConverter<IImageryRenderer>
{
    public override IImageryRenderer? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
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
                case "raster-stretch":
                    return JsonSerializer.Deserialize<RasterStretchRenderer>(ref cloneReader, newOptions);
                case "unique-value":
                    return JsonSerializer.Deserialize<UniqueValueRenderer>(ref cloneReader, newOptions);
                case "class-breaks":
                    return JsonSerializer.Deserialize<ClassBreaksRenderer>(ref cloneReader, newOptions);
                case "flow":
                    return JsonSerializer.Deserialize<FlowRenderer>(ref cloneReader, newOptions);
                case "raster-colormap":
                    return JsonSerializer.Deserialize<RasterColormapRenderer>(ref cloneReader, newOptions);
                case "raster-shaded-relief":
                    return JsonSerializer.Deserialize<RasterShadedReliefRenderer>(ref cloneReader, newOptions);
                case "vector-field":
                    return JsonSerializer.Deserialize<VectorFieldRenderer>(ref cloneReader, newOptions);
                case null:
                    return null;
            }
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, IImageryRenderer value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}