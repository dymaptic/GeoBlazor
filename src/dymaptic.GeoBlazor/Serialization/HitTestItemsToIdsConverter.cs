namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     One-directional converter that sends each hit-test target to JavaScript as <c>{ "id": "&lt;GeoBlazor Id&gt;" }</c>.
///     JavaScript resolves the Id to the live layer or graphic (see hitTestFilters.ts), so the rest of the component
///     is never read there. Serializing the whole component sent a FeatureLayer's full definition (fields, renderer,
///     form template, symbol images) on every hit test.
/// </summary>
/// <remarks>
///     Write-only: an Id is enough on the way out, and there is no read path for these targets, so
///     <see cref="Read" /> throws rather than inventing one.
/// </remarks>
internal class HitTestItemsToIdsConverter : JsonConverter<IReadOnlyCollection<IHitTestItem>>
{
    public override IReadOnlyCollection<IHitTestItem> Read(ref Utf8JsonReader reader, Type typeToConvert,
        JsonSerializerOptions options)
    {
        throw new NotImplementedException();
    }

    public override void Write(Utf8JsonWriter writer, IReadOnlyCollection<IHitTestItem> value,
        JsonSerializerOptions options)
    {
        writer.WriteStartArray();

        foreach (IHitTestItem item in value)
        {
            writer.WriteStartObject();
            writer.WriteString("id", item.Id);
            writer.WriteEndObject();
        }

        writer.WriteEndArray();
    }
}