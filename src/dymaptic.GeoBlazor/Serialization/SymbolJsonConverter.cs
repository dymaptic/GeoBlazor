namespace dymaptic.GeoBlazor.Serialization;

internal class SymbolJsonConverter : JsonConverter<Symbol>
{
    public override Symbol? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        // deserialize based on the subclass type
        var newOptions = new JsonSerializerOptions(options)
        {
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
            NumberHandling = JsonNumberHandling.AllowReadingFromString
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
                case "simple-marker":
                    return JsonSerializer.Deserialize<SimpleMarkerSymbol>(ref cloneReader, newOptions);
                case "simple-line":
                    return JsonSerializer.Deserialize<SimpleLineSymbol>(ref cloneReader, newOptions);
                case "simple-fill":
                    return JsonSerializer.Deserialize<SimpleFillSymbol>(ref cloneReader, newOptions);
                case "picture-fill":
                    return JsonSerializer.Deserialize<PictureFillSymbol>(ref cloneReader, newOptions);
                case "picture-marker":
                    return JsonSerializer.Deserialize<PictureMarkerSymbol>(ref cloneReader, newOptions);
                case "text":
                    return JsonSerializer.Deserialize<TextSymbol>(ref cloneReader, newOptions);
                case "web-style":
                    return JsonSerializer.Deserialize<WebStyleSymbol>(ref cloneReader, newOptions);
                case "cim":
                    return JsonSerializer.Deserialize<CIMSymbol>(ref cloneReader, newOptions);
                case "point-3d":
                    return JsonSerializer.Deserialize<PointSymbol3D>(ref cloneReader, newOptions);
                case "line-3d":
                    return JsonSerializer.Deserialize<LineSymbol3D>(ref cloneReader, newOptions);
                case "polygon-3d":
                    return JsonSerializer.Deserialize<PolygonSymbol3D>(ref cloneReader, newOptions);
                case "mesh-3d":
                    return JsonSerializer.Deserialize<MeshSymbol3D>(ref cloneReader, newOptions);
                case "label-3d":
                    return JsonSerializer.Deserialize<LabelSymbol3D>(ref cloneReader, newOptions);
                case null:
                    return null;
            }
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, Symbol value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}