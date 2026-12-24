namespace dymaptic.GeoBlazor.Events;

/// <summary>
///     Base record for the information carried by a Sketch or Editor tool event, such as
///     cursor updates, moves, reshapes, rotations, scaling, selection changes, and vertex
///     add/remove operations. The concrete event type is identified by the <see cref="Type"/> property.
/// </summary>
[JsonConverter(typeof(ToolEventInfoConverter))]
[CodeGenerationIgnore]
public abstract partial record ToolEventInfo
{
    /// <summary>
    ///     The type of the <see cref="ToolEventInfo"/>
    /// </summary>
    [JsonPropertyName("type")]
    public abstract ToolEventInfoType Type { get; }
}

internal class ToolEventInfoConverter : JsonConverter<ToolEventInfo>
{
    public override ToolEventInfo? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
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
                case "cursor-update":
                    return JsonSerializer.Deserialize<CursorUpdateEventInfo>(ref cloneReader, newOptions);

                case "move":
                case "move-start":
                case "move-stop":
                    return JsonSerializer.Deserialize<MoveEventInfo>(ref cloneReader, newOptions);
                case "reshape":
                case "reshape-start":
                case "reshape-stop":
                    return JsonSerializer.Deserialize<ReshapeEventInfo>(ref cloneReader, newOptions);
                case "rotate":
                case "rotate-start":
                case "rotate-stop":
                    return JsonSerializer.Deserialize<RotateEventInfo>(ref cloneReader, newOptions);
                case "scale":
                case "scale-start":
                case "scale-stop":
                    return JsonSerializer.Deserialize<ScaleEventInfo>(ref cloneReader, newOptions);
                case "selection-change":
                    return JsonSerializer.Deserialize<SelectionChangeEventInfo>(ref cloneReader, newOptions);
                case "vertex-add":
                    return JsonSerializer.Deserialize<VertexAddEventInfo>(ref cloneReader, newOptions);
                case "vertex-remove":
                    return JsonSerializer.Deserialize<VertexRemoveEventInfo>(ref cloneReader, newOptions);
            }
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, ToolEventInfo value, JsonSerializerOptions options)
    {
        throw new NotImplementedException();
    }
}