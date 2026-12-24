namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(SpatialReferenceConverter))]
[ProtobufSerializable]
public partial class SpatialReference : IEquatable<SpatialReference>,
    IProtobufSerializable<SpatialReferenceSerializationRecord>
{
    /// <summary>
    ///     A convenience static instance for WGS84 Spatial Reference.
    /// </summary>
    [JsonIgnore]
    [CodeGenerationIgnore]
    public static SpatialReference Wgs84 => new(4326);

    /// <summary>
    ///     A convenience static instance for WebMercator Spatial Reference.
    /// </summary>
    [JsonIgnore]
    [CodeGenerationIgnore]
    public static SpatialReference WebMercator => new(3857);

    /// <summary>
    ///     Indicates if the spatial reference refers to a geographic coordinate system.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public bool? IsGeographic { get; set; }

    /// <summary>
    ///     Indicates if the wkid of the spatial reference object is one of the following values: 102113, 102100, 3857.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [Parameter]
    [CodeGenerationIgnore]
    public bool? IsWebMercator { get; set; }


    /// <summary>
    ///     Indicates if the spatial reference of the map supports wrapping around the International Date Line.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [Parameter]
    [CodeGenerationIgnore]
    public bool? IsWrappable { get; set; }

    /// <summary>
    ///     Indicates if the wkid of the spatial reference object is 4326.
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public bool? IsWgs84 { get; set; }


    /// <summary>
    ///     Returns a deep clone of the Spatial Reference.
    /// </summary>
    public SpatialReference Clone()
    {
        return Wkid.HasValue ? new SpatialReference(Wkid!.Value) : new SpatialReference();
    }

    /// <inheritdoc />
    public SpatialReferenceSerializationRecord ToProtobuf()
    {
        return new SpatialReferenceSerializationRecord(Wkid, Wkt, Wkt2)
        {
            Id = Id.ToString()
        };
    }

    /// <summary>
    ///     Determines whether the specified <see cref="SpatialReference" /> is equal to the current <see cref="SpatialReference" />.
    /// </summary>
    public bool Equals(SpatialReference? other)
    {
        if (other is null) return false;
        if (ReferenceEquals(this, other)) return true;

        return Wkid == other.Wkid && Wkt == other.Wkt && Wkt2 == other.Wkt2 && Equals(ImageCoordinateSystem, other.ImageCoordinateSystem);
    }

    /// <inheritdoc />
    public override bool Equals(object? obj)
    {
        if (obj is null) return false;
        if (ReferenceEquals(this, obj)) return true;
        if (obj.GetType() != GetType()) return false;

        return Equals((SpatialReference)obj);
    }

    /// <inheritdoc />
    public override int GetHashCode()
    {
        return HashCode.Combine(Wkid, Wkt, Wkt2, ImageCoordinateSystem);
    }

    /// <summary>
    ///     Override to provide custom equality
    /// </summary>
    public static bool operator ==(SpatialReference? left, SpatialReference? right)
    {
        return Equals(left, right);
    }

    /// <summary>
    ///    Override to provide custom inequality
    /// </summary>
    public static bool operator !=(SpatialReference? left, SpatialReference? right)
    {
        return !Equals(left, right);
    }
}

internal class SpatialReferenceConverter : JsonConverter<SpatialReference>
{
    public override SpatialReference? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var spatialReference = new SpatialReference();
        while (reader.Read())
        {
            switch (reader.TokenType)
            {
                case JsonTokenType.PropertyName:
                    string? propertyName = reader.GetString();
                    reader.Read();
#pragma warning disable BL0005
                    switch (propertyName)
                    {
                        case "id":
                            if (Guid.TryParse(reader.GetString(), out Guid id))
                            {
                                spatialReference.Id = id;
                            }

                            break;
                        case "wkid":
                            spatialReference.Wkid = reader.GetInt32();
                            break;
                        case "wkt":
                            spatialReference.Wkt = reader.GetString();
                            break;
                        case "wkt2":
                            spatialReference.Wkt2 = reader.GetString();
                            break;
                        case "isGeographic":
                            spatialReference.IsGeographic = reader.GetBoolean();
                            break;
                        case "isWebMercator":
                            spatialReference.IsWebMercator = reader.GetBoolean();
                            break;
                        case "isWgs84":
                            spatialReference.IsWgs84 = reader.GetBoolean();
                            break;
                        case "isWrappable":
                            spatialReference.IsWrappable = reader.GetBoolean();
                            break;
                        case "imageCoordinateSystem":
                            spatialReference.ImageCoordinateSystem = reader.GetString();
                            break;
                    }

                    break;
                case JsonTokenType.EndObject:
                    return spatialReference;
            }
#pragma warning restore BL0005
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, SpatialReference? value, JsonSerializerOptions options)
    {
        if (value is null)
        {
            writer.WriteNullValue();
            return;
        }

        writer.WriteStartObject();
        writer.WriteString("id", value.Id.ToString());
        if (value.Wkid.HasValue)
        {
            writer.WriteNumber("wkid", value.Wkid.Value);
        }
        else if (!string.IsNullOrWhiteSpace(value.Wkt))
        {
            writer.WriteString("wkt", value.Wkt);
        }
        else if (!string.IsNullOrWhiteSpace(value.Wkt2))
        {
            writer.WriteString("wkt2", value.Wkt2);
        }

        // A reference may legitimately carry no identifier, and a generated member that resolves its receiver through
        // getJsComponent now serializes this object on the first call. Throwing here turned an ordinary read into an
        // ArgumentException that the surrounding catch (JSException) never saw, so whatever identifiers the reference
        // has are written and the JavaScript side decides what it can rebuild (GeoBlazor issue #1183).
        // ImageCoordinateSystem is deliberately not written: this converter feeds every interop payload, ArcGIS types
        // that field as an object rather than the JSON text this property stores, and sending the text would put a
        // string into fields the SDK owns.
        writer.WriteEndObject();
    }
}