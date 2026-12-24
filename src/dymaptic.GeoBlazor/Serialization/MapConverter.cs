namespace dymaptic.GeoBlazor.Serialization;

// Serializes a Map-typed property using its runtime type so derived map types (WebMap, WebScene)
// include their own properties (e.g. PortalItem). Default declared-type serialization only writes
// base Map members and silently drops them, leaving portal-loaded maps empty.
internal class MapConverter : JsonConverter<Map>
{
    public override Map? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        // View.Map is write-only across the JS boundary (maps are built C#-side and referenced by id;
        // they are never deserialized back into a Map). This converter exists only to force runtime-type
        // serialization on Write. Fail loudly rather than risk a silent infinite loop if a future path
        // ever deserializes a Map through this property-level converter.
        throw new NotSupportedException(
            "Map is not deserialized from JavaScript; MapConverter only supports serialization.");
    }

    public override void Write(Utf8JsonWriter writer, Map value, JsonSerializerOptions options)
    {
        // A top-level Map is its own document, so writing it here would nest it inside itself without end.
        // The members of the root already carry the document, and JavaScript falls back to them.
        if (value.RendersMap)
        {
            writer.WriteNullValue();

            return;
        }

        JsonSerializer.Serialize(writer, value, value.GetType(), options);
    }
}