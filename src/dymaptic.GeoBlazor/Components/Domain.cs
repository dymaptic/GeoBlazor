namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(DomainConverter))]
public abstract partial class Domain
{
    /// <summary>
    ///     The domain type.
    /// </summary>
    public abstract DomainType Type { get; }

}

internal class DomainConverter : JsonConverter<Domain>
{
    public override Domain? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var json = JsonDocument.ParseValue(ref reader);
        var type = json.RootElement.GetProperty("type").GetString();

        Domain? result = null;

        switch (type)
        {
            // 5.x CodedValueDomain is no longer generic: CodedValue carries either a string or a numeric code,
            // so the string/double lookahead this used to do has nothing left to choose between.
            case "coded-value":
                result = JsonSerializer.Deserialize<CodedValueDomain>(json.RootElement.GetRawText(), options);
                break;
            case "range":
                result = JsonSerializer.Deserialize<RangeDomain>(json.RootElement.GetRawText(), options);
                break;
            case "inherited":
                result = JsonSerializer.Deserialize<InheritedDomain>(json.RootElement.GetRawText(), options);
                break;
            default:
                return null;
        }

        return result;
    }

    public override void Write(Utf8JsonWriter writer, Domain value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, (object)value, options);
    }
}