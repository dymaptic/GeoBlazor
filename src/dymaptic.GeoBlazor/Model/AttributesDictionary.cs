namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Dictionary of Graphic Attributes that can be asynchronously updated
/// </summary>
/// <remarks>
///     Attributes whose field type is an object ID (<c>oid</c>) are exposed as <see cref="ObjectId" /> values even
///     when the layer names the field something other than <c>OBJECTID</c>.
/// </remarks>
[JsonConverter(typeof(AttributesDictionaryConverter))]
public class AttributesDictionary : IEquatable<AttributesDictionary>, IEnumerable<KeyValuePair<string, object?>>
{
    /// <summary>
    ///     Constructor for a new, empty dictionary
    /// </summary>
    public AttributesDictionary()
    {
        _backingDictionary = new Dictionary<string, object?>();
    }

    /// <summary>
    ///     Constructor from existing dictionary
    /// </summary>
    /// <param name="dictionary">
    ///     The dictionary to use
    /// </param>
    public AttributesDictionary(Dictionary<string, object?> dictionary)
    {
        _backingDictionary = new Dictionary<string, object?>();
        JsonSerializerOptions options = GeoBlazorSerialization.JsonSerializerOptions;

        foreach (KeyValuePair<string, object?> kvp in dictionary)
        {
            if (string.Equals(kvp.Key, "OBJECTID", StringComparison.OrdinalIgnoreCase))
            {
                if (kvp.Value is string objectIdString)
                {
                    _backingDictionary[kvp.Key] = new ObjectId(objectIdString);
                }
                else if (kvp.Value is long objectIdLong)
                {
                    _backingDictionary[kvp.Key] = new ObjectId(objectIdLong);
                }
                else if (kvp.Value is int objectIdInt)
                {
                    _backingDictionary[kvp.Key] = new ObjectId(objectIdInt);
                }
                else if (kvp.Value is JsonElement jsonObjectIdElement)
                {
                    if (jsonObjectIdElement.ValueKind == JsonValueKind.Number
                        && jsonObjectIdElement.TryGetInt64(out long objectIdLong2))
                    {
                        _backingDictionary[kvp.Key] = new ObjectId(objectIdLong2);
                    }
                    else if (jsonObjectIdElement.ValueKind == JsonValueKind.String)
                    {
                        _backingDictionary[kvp.Key] = new ObjectId(jsonObjectIdElement.ToString());
                    }
                    else if (jsonObjectIdElement.ValueKind == JsonValueKind.Null)
                    {
                        _backingDictionary[kvp.Key] = null;
                    }
                }
                else if (kvp.Value is null)
                {
                    _backingDictionary[kvp.Key] = null;
                }
                else
                {
                    _backingDictionary[kvp.Key] = kvp.Value;
                }

                continue;
            }

            _backingDictionary[kvp.Key] = NormalizeValue(kvp.Value, options);
        }
    }

    /// <summary>
    ///     Coerces a raw deserialized value (commonly a <see cref="JsonElement" /> boxed from a JS-interop
    ///     payload) into the most specific CLR type available, so downstream consumers - including
    ///     <see cref="AttributesDictionaryConverter" /> when re-serializing for JS - see a real
    ///     int/long/DateTime/Guid instead of an opaque JsonElement.
    /// </summary>
    private static object? NormalizeValue(object? value, JsonSerializerOptions options)
    {
        if (value is not JsonElement jsonElement)
        {
            return value;
        }

        object? typedValue = jsonElement.ValueKind switch
        {
            JsonValueKind.Object => jsonElement.Deserialize(typeof(object), options),
            JsonValueKind.Array => jsonElement.Deserialize(typeof(IEnumerable<object>), options),
            JsonValueKind.False => false,
            JsonValueKind.True => true,
            JsonValueKind.Number => double.Parse(jsonElement.ToString(), CultureInfo.InvariantCulture),
            JsonValueKind.String => jsonElement.ToString(),
            _ => jsonElement
        };

        if (typedValue is double)
        {
            if (int.TryParse(jsonElement.ToString(), NumberStyles.None, CultureInfo.InvariantCulture,
                out int intVal))
            {
                typedValue = intVal;
            }
            else if (long.TryParse(jsonElement.ToString(), NumberStyles.None, CultureInfo.InvariantCulture,
                out long longVal))
            {
                typedValue = longVal;
            }
        }

        if (typedValue is string stringValue)
        {
            if (Guid.TryParse(stringValue, out Guid guidValue))
            {
                typedValue = guidValue;
            }
            else if (DateTime.TryParse(stringValue, CultureInfo.InvariantCulture, DateTimeStyles.None,
                out DateTime dateValue))
            {
                typedValue = dateValue;
            }
        }

        return typedValue ?? null;
    }

    /// <summary>
    ///     Internal constructor for use with Protobuf deserialization
    /// </summary>
    /// <param name="serializedAttributes">
    ///     The serialized attributes to use.
    /// </param>
    internal AttributesDictionary(AttributeSerializationRecord[]? serializedAttributes)
    {
        _backingDictionary = new Dictionary<string, object?>();

        if (serializedAttributes is not null)
        {
            foreach (AttributeSerializationRecord record in serializedAttributes)
            {
                if (record.Value is null)
                {
                    _backingDictionary[record.Key] = null;

                    continue;
                }

                if (record.IsObjectIdField)
                {
                    if (!record.IsTextObjectIdField
                        && AttributeSerializationRecord.TryGetNumericObjectId(record.Value, out long numVal))
                    {
                        _backingDictionary[record.Key] = new ObjectId(numVal);
                    }
                    else
                    {
                        _backingDictionary[record.Key] = new ObjectId(record.Value)
                        {
                            IsTextObjectId = record.IsTextObjectIdField
                        };
                    }

                    continue;
                }

                switch (record.ValueType)
                {
                    case "System.Int32":
                    case "integer":
                        _backingDictionary[record.Key] = int.Parse(record.Value!, CultureInfo.InvariantCulture);

                        break;
                    case "System.Int16":
                    case "small-integer":
                        _backingDictionary[record.Key] = short.Parse(record.Value!, CultureInfo.InvariantCulture);

                        break;
                    case "System.Int64":
                    case "big-integer":
                        _backingDictionary[record.Key] = long.Parse(record.Value!, CultureInfo.InvariantCulture);

                        break;
                    case "System.Single":
                    case "single":
                        _backingDictionary[record.Key] = float.Parse(record.Value!, CultureInfo.InvariantCulture);

                        break;
                    case "System.Double":
                    case "double":
                        _backingDictionary[record.Key] = double.Parse(record.Value!, CultureInfo.InvariantCulture);

                        break;
                    case "[object Number]":
                        // Signed forms belong here: NumberStyles.None rejects a leading sign, so every negative
                        // attribute value and every pre-1970 epoch was dropped, and a dropped key reads as an
                        // attribute JavaScript removed.
                        if (int.TryParse(record.Value, NumberStyles.Integer, CultureInfo.InvariantCulture,
                            out int intVal))
                        {
                            _backingDictionary[record.Key] = intVal;
                        }
                        else if (long.TryParse(record.Value, NumberStyles.Integer, CultureInfo.InvariantCulture,
                            out long longVal))
                        {
                            _backingDictionary[record.Key] = longVal;
                        }
                        else if (double.TryParse(record.Value, NumberStyles.Float, CultureInfo.InvariantCulture,
                            out double doubleVal))
                        {
                            _backingDictionary[record.Key] = doubleVal;
                        }

                        break;
                    case "System.Boolean":
                    case "[object Boolean]":
                        _backingDictionary[record.Key] = bool.Parse(record.Value!);

                        break;
                    case "guid":
                        _backingDictionary[record.Key] = Guid.Parse(record.Value!);

                        break;
                    case "System.DateTime":
                    case "date":
                    case "timestamp-offset":
                    case "[object Date]":
                        // Date is serialized in ArcGIS as a long unix timestamp, so we check for this first.
                        if (long.TryParse(record.Value, out long unixTimestamp))
                        {
                            _backingDictionary[record.Key] =
                                DateTimeOffset.FromUnixTimeMilliseconds(unixTimestamp).DateTime;
                        }
                        else
                        {
                            _backingDictionary[record.Key] =
                                DateTime.Parse(record.Value!, CultureInfo.InvariantCulture);
                        }

                        break;
                    case "System.String":
                    case "string":
                    case "esriFieldTypeString":
                        // A text field's value is text, whatever it looks like. Parsing it as a Guid or a DateTime
                        // here relabels it as that type on the way back out, so a text field holding "2026-12-08"
                        // reached ArcGIS as an epoch number and a text ObjectId lost its leading zeros.
                        _backingDictionary[record.Key] = record.Value;

                        break;
                    case "System.DateOnly":
                    case "date-only":
                        _backingDictionary[record.Key] = DateOnly.Parse(record.Value!, CultureInfo.InvariantCulture);

                        break;
                    case "System.TimeOnly":
                    case "time-only":
                        _backingDictionary[record.Key] = TimeOnly.Parse(record.Value!, CultureInfo.InvariantCulture);

                        break;
                    default:
                        if (Guid.TryParse(record.Value, out Guid guidValue))
                        {
                            _backingDictionary[record.Key] = guidValue;
                        }
                        else if (DateTime.TryParse(record.Value, CultureInfo.InvariantCulture, DateTimeStyles.None,
                            out DateTime dateValue))
                        {
                            _backingDictionary[record.Key] = dateValue;
                        }
                        else
                        {
                            _backingDictionary[record.Key] = record.Value;
                        }

                        break;
                }
            }
        }
    }

    /// <summary>
    ///     Explicit conversion from AttributesDictionary to <see cref="Dictionary{TKey,TValue}" />.
    /// </summary>
    public static explicit operator Dictionary<string, object?>(AttributesDictionary attributesDictionary)
    {
        return attributesDictionary._backingDictionary;
    }

    /// <summary>
    ///     Equality operator
    /// </summary>
    public static bool operator ==(AttributesDictionary left, AttributesDictionary right)
    {
        return Equals(left, right);
    }

    /// <summary>
    ///     Inequality operator
    /// </summary>
    public static bool operator !=(AttributesDictionary? left, AttributesDictionary? right)
    {
        return !Equals(left, right);
    }

    /// <summary>
    ///     Event that is fired when an attribute is added, updated or removed
    /// </summary>
    [JsonIgnore]
    public Func<Task>? OnChange { get; set; }

    /// <summary>
    ///     The number of attribute entries in the dictionary
    /// </summary>
    public int Count => _backingDictionary.Count;

    /// <summary>
    ///     Returns all the keys in the dictionary
    /// </summary>
    public Dictionary<string, object?>.KeyCollection Keys => _backingDictionary.Keys;

    /// <summary>
    ///     Returns all the values in the dictionary
    /// </summary>
    public Dictionary<string, object?>.ValueCollection Values => _backingDictionary.Values;

    /// <inheritdoc />
    public IEnumerator<KeyValuePair<string, object?>> GetEnumerator()
    {
        return _backingDictionary.GetEnumerator();
    }

    IEnumerator IEnumerable.GetEnumerator()
    {
        return GetEnumerator();
    }

    /// <inheritdoc />
    public bool Equals(AttributesDictionary? other)
    {
        if (ReferenceEquals(null, other)) return false;
        if (ReferenceEquals(this, other)) return true;
        if (other.Count != Count) return false;

        foreach (KeyValuePair<string, object?> pair in _backingDictionary)
        {
            if (!other.TryGetValue(pair.Key, out object? value)) return false;

            if (value is null)
            {
                return false;
            }

            if (!value.Equals(pair.Value)) return false;
        }

        return true;
    }

    /// <summary>
    ///     Attempts to get the value associated with the specified key from the dictionary.
    /// </summary>
    /// <param name="key">
    ///     The key to search for
    /// </param>
    /// <param name="value">
    ///     Out parameter for the found value, if any. If not found, returns the default value for the type.
    /// </param>
    /// <returns>
    ///     True if the key was found, false otherwise.
    /// </returns>
    public bool TryGetValue(string key, out object? value)
    {
        return _backingDictionary.TryGetValue(key, out value);
    }

    /// <summary>
    ///     Adds or updates the value associated with the specified key.
    /// </summary>
    /// <param name="key">
    ///     The key to add or update
    /// </param>
    /// <param name="value">
    ///     The value to add or update
    /// </param>
    public async Task AddOrUpdate(string key, object? value)
    {
        object? normalizedValue = NormalizeValue(value, GeoBlazorSerialization.JsonSerializerOptions);

        if (string.Equals("OBJECTID", key, StringComparison.OrdinalIgnoreCase))
        {
            if (normalizedValue is string objectIdString)
            {
                _backingDictionary[key] = new ObjectId(objectIdString);
            }
            else if (normalizedValue is long objectIdLong)
            {
                _backingDictionary[key] = new ObjectId(objectIdLong);
            }
            else
            {
                _backingDictionary[key] = normalizedValue;
            }
        }
        else
        {
            _backingDictionary[key] = normalizedValue;
        }

        if (OnChange is not null)
        {
            await OnChange();
        }
    }

    /// <summary>
    ///     Updates the AttributesDictionary with new key/value pairs from a <see cref="Dictionary{TKey,TValue}" />
    /// </summary>
    /// <param name="newEntries">
    ///     The new key/value pairs to add or update
    /// </param>
    public async Task AddOrUpdate(Dictionary<string, object> newEntries)
    {
        foreach (KeyValuePair<string, object> kvp in newEntries)
        {
            if (string.Equals("OBJECTID", kvp.Key, StringComparison.OrdinalIgnoreCase))
            {
                if (kvp.Value is string objectIdString)
                {
                    _backingDictionary[kvp.Key] = new ObjectId(objectIdString);
                }
                else if (kvp.Value is long objectIdLong)
                {
                    _backingDictionary[kvp.Key] = new ObjectId(objectIdLong);
                }
                else
                {
                    _backingDictionary[kvp.Key] = kvp.Value;
                }

                continue;
            }

            _backingDictionary[kvp.Key] = kvp.Value;
        }

        if (OnChange is not null)
        {
            await OnChange();
        }
    }

    /// <summary>
    ///     Removes the value associated with the specified key.
    /// </summary>
    /// <param name="key">
    ///     The key to remove
    /// </param>
    public async Task Remove(string key)
    {
        _backingDictionary.Remove(key);

        if (OnChange is not null)
        {
            await OnChange();
        }
    }

    /// <summary>
    ///     Removes all keys and values from the dictionary.
    /// </summary>
    public async Task Clear()
    {
        _backingDictionary.Clear();

        if (OnChange is not null)
        {
            await OnChange();
        }
    }

    /// <summary>
    ///     Determines whether the dictionary contains the specified key.
    /// </summary>
    /// <param name="key">
    ///     The key to locate in the dictionary
    /// </param>
    /// <returns>
    ///     True if the key was found, false otherwise.
    /// </returns>
    public bool ContainsKey(string key)
    {
        return _backingDictionary.ContainsKey(key);
    }

    /// <summary>
    ///     Determines whether the dictionary contains the specified value.
    /// </summary>
    /// <param name="value">
    ///     The value to locate in the dictionary
    /// </param>
    /// <returns>
    ///     True if the value was found, false otherwise.
    /// </returns>
    public bool ContainsValue(object value)
    {
        return _backingDictionary.ContainsValue(value);
    }

    /// <inheritdoc />
    public override bool Equals(object? obj)
    {
        if (ReferenceEquals(null, obj)) return false;
        if (ReferenceEquals(this, obj)) return true;
        if (obj.GetType() != GetType()) return false;

        return Equals((AttributesDictionary)obj);
    }

    /// <summary>
    ///     Determines whether the dictionary contains the same keys and values as the specified dictionary.
    /// </summary>
    public bool Equals(Dictionary<string, object> otherDictionary)
    {
        if (otherDictionary.Count != Count) return false;

        foreach (KeyValuePair<string, object?> pair in _backingDictionary)
        {
            if (!otherDictionary.TryGetValue(pair.Key, out object? value)) return false;

            if (!value.Equals(pair.Value)) return false;
        }

        return true;
    }

    /// <summary>
    ///     Formats an attribute value as text for JavaScript with the invariant culture, so a decimal keeps its
    ///     decimal point on a host whose culture uses a comma for it.
    /// </summary>
    internal static string? ToInvariantText(object? value)
    {
        return value is IFormattable formattable
            ? formattable.ToString(null, CultureInfo.InvariantCulture)
            : value?.ToString();
    }

    /// <summary>
    ///     Merges the attribute values a JavaScript readback reported into this dictionary.
    /// </summary>
    /// <param name="reported">
    ///     The attributes deserialized from the readback.
    /// </param>
    /// <remarks>
    ///     A readback can only see JavaScript's view of a value, so it reports a <see cref="DateOnly" /> and a
    ///     <see cref="TimeOnly" /> as a <see cref="DateTime" />, and a <see cref="DateTime" /> or a
    ///     <see cref="DateTimeOffset" /> as epoch milliseconds. A value the readback re-reports unchanged therefore
    ///     keeps the application's own object, with its type, its ticks, and a <see cref="DateTime" />'s
    ///     <see cref="DateTime.Kind" />. A value that did change, or that this method cannot tell apart from an
    ///     unchanged one, takes the reported value: the readback is then the only evidence of what JavaScript now
    ///     holds. Keys JavaScript dropped are removed.
    /// </remarks>
    internal void MergeFromJavaScriptReadback(AttributesDictionary reported)
    {
        foreach (KeyValuePair<string, object?> entry in reported)
        {
            if (!_backingDictionary.TryGetValue(entry.Key, out object? existing) || existing is null)
            {
                _backingDictionary[entry.Key] = entry.Value;

                continue;
            }

            _backingDictionary[entry.Key] = IsUnchanged(existing, entry.Value) ? existing : entry.Value;
        }

        List<string> removedKeys = _backingDictionary.Keys
            .Where(key => !reported.ContainsKey(key))
            .ToList();

        foreach (string key in removedKeys)
        {
            _backingDictionary.Remove(key);
        }
    }

    /// <summary>
    ///     A copy of this dictionary that shares no backing storage, so a readback can be reconciled into it without
    ///     changing a dictionary the application may share with another graphic.
    /// </summary>
    internal AttributesDictionary CopyShallow()
    {
        AttributesDictionary copy = new();

        foreach (KeyValuePair<string, object?> entry in _backingDictionary)
        {
            copy._backingDictionary[entry.Key] = entry.Value;
        }

        return copy;
    }

    // Whether the readback is reporting the value this dictionary already holds. Only the types the round trip
    // mislabels are compared, and only at the precision the round trip carries: a sub-second TimeOnly remainder and a
    // sub-millisecond DateTime remainder are not visible to JavaScript, so they cannot be a change. Nothing here
    // constructs a value from the report, which is why a number JavaScript cannot express as a date is simply a
    // changed value rather than a conversion that can throw.
    private static bool IsUnchanged(object existing, object? reported)
    {
        return existing switch
        {
            DateOnly dateOnly => SameDate(dateOnly, reported),
            TimeOnly timeOnly => SameTime(timeOnly, reported),
            DateTime dateTime => SameInstant(ToJavaScriptInstant(dateTime), reported),
            DateTimeOffset offset => SameInstant(offset, reported),
            string text => SameText(text, reported),
            _ => false
        };
    }

    private static bool SameDate(DateOnly existing, object? reported)
    {
        if (reported is DateOnly reportedDateOnly) return reportedDateOnly == existing;

        if (reported is string text)
        {
            return DateOnly.TryParse(text, CultureInfo.InvariantCulture, DateTimeStyles.None, out DateOnly parsed)
                && parsed == existing;
        }

        // The write path sends a date as "yyyy-MM-dd", so its readback lands at midnight. A time of day is
        // information a DateOnly cannot hold, which makes it a change.
        if (!TryGetReportedInstant(reported, out DateTimeOffset instant) || instant.TimeOfDay != TimeSpan.Zero)
        {
            return false;
        }

        return DateOnly.FromDateTime(instant.DateTime) == existing;
    }

    private static bool SameTime(TimeOnly existing, object? reported)
    {
        TimeOnly existingToTheSecond = new(existing.Ticks - (existing.Ticks % TimeSpan.TicksPerSecond));

        if (reported is TimeOnly reportedTimeOnly) return reportedTimeOnly == existingToTheSecond;

        if (reported is string reportedText
            && TimeOnly.TryParse(reportedText, CultureInfo.InvariantCulture, DateTimeStyles.None, out TimeOnly parsed))
        {
            return parsed == existingToTheSecond;
        }

        // The write path sends a time as "HH:mm:ss", which the reader parses onto the day it ran, so a value stamped
        // onto any other day is information a TimeOnly cannot hold and therefore a change. Yesterday is included so a
        // run that crosses midnight between the readback and the merge cannot turn an unchanged value into a change.
        if (!TryGetReportedInstant(reported, out DateTimeOffset instant)
            || (instant.Date != DateTime.Today && instant.Date != DateTime.Today.AddDays(-1)))
        {
            return false;
        }

        return TimeOnly.FromDateTime(instant.DateTime) == existingToTheSecond;
    }

    // Text reaches JavaScript as text, but both readers parse text that looks like a date or a Guid, because a
    // graphics layer carries no field types to say otherwise. Comparing against that same parse is what keeps an
    // unchanged string from being replaced by the date it happens to spell.
    private static bool SameText(string existing, object? reported)
    {
        switch (reported)
        {
            case string reportedText:
                return string.Equals(existing, reportedText, StringComparison.Ordinal);
            case Guid reportedGuid:
                return Guid.TryParse(existing, out Guid existingGuid) && existingGuid == reportedGuid;
            case DateTime reportedDateTime:
                return DateTime.TryParse(existing, CultureInfo.InvariantCulture, DateTimeStyles.None,
                    out DateTime existingDateTime) && existingDateTime == reportedDateTime;
            case DateTimeOffset reportedOffset:
                return DateTimeOffset.TryParse(existing, CultureInfo.InvariantCulture, DateTimeStyles.None,
                    out DateTimeOffset existingOffset) && existingOffset == reportedOffset;
            default:
                return false;
        }
    }

    private static bool SameInstant(DateTimeOffset existing, object? reported)
    {
        return TryGetReportedInstant(reported, out DateTimeOffset reportedInstant)
            && reportedInstant.ToUnixTimeMilliseconds() == existing.ToUnixTimeMilliseconds();
    }

    // The instant JavaScript receives for this value: the write path sends an "O" string, and attributes.ts reads text
    // with no offset as UTC, so an Unspecified value travels as the UTC reading of its clock face. A conversion that
    // cannot be expressed is reported as "not the same value", which takes the reported value and never throws.
    private static DateTimeOffset? ToJavaScriptInstant(DateTime value)
    {
        try
        {
            return value.Kind switch
            {
                DateTimeKind.Utc => new DateTimeOffset(value),
                DateTimeKind.Local => new DateTimeOffset(value),
                _ => new DateTimeOffset(DateTime.SpecifyKind(value, DateTimeKind.Utc))
            };
        }
        catch (ArgumentOutOfRangeException)
        {
            return null;
        }
    }

    private static bool SameInstant(DateTimeOffset? existing, object? reported)
    {
        if (existing is null) return false;

        return TryGetReportedInstant(reported, out DateTimeOffset reportedInstant)
            && reportedInstant.ToUnixTimeMilliseconds() == existing.Value.ToUnixTimeMilliseconds();
    }

    // Every form a date or time reaches JavaScript as, read back as an instant. The epoch form is range-checked
    // because a graphic's attribute can hold any number, and FromUnixTimeMilliseconds throws outside 0001..9999.
    private static bool TryGetReportedInstant(object? reported, out DateTimeOffset value)
    {
        value = default;

        switch (reported)
        {
            case DateTimeOffset offset:
                value = offset;

                return true;
            case DateTime dateTime:
                return TryToInstant(dateTime, out value);
            case long epoch:
                return TryFromUnixTimeMilliseconds(epoch, out value);
            case int epoch:
                return TryFromUnixTimeMilliseconds(epoch, out value);
            case double epoch when !double.IsNaN(epoch) && !double.IsInfinity(epoch)
                && epoch is >= long.MinValue and <= long.MaxValue:
                return TryFromUnixTimeMilliseconds((long)epoch, out value);
            case string text when long.TryParse(text, NumberStyles.Integer, CultureInfo.InvariantCulture,
                out long epochText):
                return TryFromUnixTimeMilliseconds(epochText, out value);
            case string text when DateTimeOffset.TryParse(text, CultureInfo.InvariantCulture,
                DateTimeStyles.RoundtripKind, out DateTimeOffset parsed):
                value = parsed;

                return true;
            default:
                return false;
        }
    }

    private static bool TryToInstant(DateTime value, out DateTimeOffset instant)
    {
        instant = default;

        try
        {
            instant = value.Kind switch
            {
                DateTimeKind.Utc => new DateTimeOffset(value),
                DateTimeKind.Local => new DateTimeOffset(value),
                _ => new DateTimeOffset(DateTime.SpecifyKind(value, DateTimeKind.Utc))
            };

            return true;
        }
        catch (ArgumentOutOfRangeException)
        {
            return false;
        }
    }

    private static bool TryFromUnixTimeMilliseconds(long milliseconds, out DateTimeOffset value)
    {
        value = default;

        if (milliseconds < MinUnixMilliseconds || milliseconds > MaxUnixMilliseconds) return false;

        value = DateTimeOffset.FromUnixTimeMilliseconds(milliseconds);

        return true;
    }

    /// <inheritdoc />
    public override int GetHashCode()
    {
        return _backingDictionary.GetHashCode();
    }

    /// <summary>
    ///     Converts the attributes dictionary to an array of protobuf serialization records.
    /// </summary>
    public AttributeSerializationRecord[] ToProtobufArray()
    {
        return _backingDictionary
            .Select(kvp =>
            {
                string valueType = kvp.Value?.GetType().ToString() ?? "null";

                if (kvp.Value is ObjectId objectId)
                {
                    // "oid" and "oid-text" keep the custom field identity across a C# round trip, and JavaScript
                    // reads "oid" as numeric and "oid-text" as text, so a numeric-looking text ID stays text.
                    valueType = objectId.IsTextObjectId
                        || !AttributeSerializationRecord.TryGetNumericObjectId(objectId.StringVal, out _)
                            ? "oid-text"
                            : "oid";
                }

                string? stringVal = valueType switch
                {
                    "System.DateTime" => ((DateTime)kvp.Value!).ToString("O", CultureInfo.InvariantCulture),
                    "System.DateTimeOffset" => ((DateTimeOffset)kvp.Value!).ToString("O", CultureInfo.InvariantCulture),
                    "System.DateOnly" => ((DateOnly)kvp.Value!).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
                    "System.TimeOnly" => ((TimeOnly)kvp.Value!).ToString("HH:mm:ss", CultureInfo.InvariantCulture),
                    null => string.Empty,
                    // Invariant, so a number keeps its decimal point on a comma-decimal host: JavaScript reads
                    // "1,5" as text, which turns a double field into a string field.
                    _ => ToInvariantText(kvp.Value)
                };

                return new AttributeSerializationRecord(kvp.Key, stringVal, valueType!);
            })
            .ToArray();
    }

    /// <inheritdoc />
    public AttributeCollectionSerializationRecord ToProtobuf()
    {
        return new AttributeCollectionSerializationRecord(ToProtobufArray());
    }

    // The bounds DateTimeOffset.FromUnixTimeMilliseconds accepts: 0001-01-01 and 9999-12-31.
    private const long MinUnixMilliseconds = -62_135_596_800_000;
    private const long MaxUnixMilliseconds = 253_402_300_799_999;

    private readonly Dictionary<string, object?> _backingDictionary;

    /// <summary>
    ///     Gets the value associated with the specified key.
    /// </summary>
    /// <param name="key">
    ///     The key to get the value for
    /// </param>
    public object? this[string key] => _backingDictionary[key];
}

internal class AttributesDictionaryConverter : JsonConverter<AttributesDictionary>
{
    public override AttributesDictionary? Read(ref Utf8JsonReader reader, Type typeToConvert,
        JsonSerializerOptions options)
    {
        // if first symbol is array
        if (reader.TokenType == JsonTokenType.StartArray)
        {
            AttributeSerializationRecord[]? records =
                JsonSerializer.Deserialize<AttributeSerializationRecord[]>(ref reader, options);

            return new AttributesDictionary(records);
        }

        // read as a dictionary
        Dictionary<string, object?>? dictionary =
            JsonSerializer.Deserialize<Dictionary<string, object?>>(ref reader, options);

        if (dictionary is null)
        {
            return null;
        }

        return new AttributesDictionary(dictionary);
    }

    public override void Write(Utf8JsonWriter writer, AttributesDictionary value, JsonSerializerOptions options)
    {
        writer.WriteStartArray();

        foreach (KeyValuePair<string, object?> entry in (Dictionary<string, object?>)value)
        {
            string valueType = entry.Value?.GetType().ToString() ?? "null";

            if (entry.Value is ObjectId objectId)
            {
                // Label an ObjectId the way the protobuf path does, so JavaScript can tell a numeric ID from a text
                // ID. Its type name alone reads as numeric, which turned the text ID "0012" into 12.
                valueType = objectId.IsTextObjectId
                    || !AttributeSerializationRecord.TryGetNumericObjectId(objectId.StringVal, out _)
                        ? "oid-text"
                        : "oid";
            }

            string? stringVal = valueType switch
            {
                "System.DateTime" => ((DateTime)entry.Value!).ToString("O", CultureInfo.InvariantCulture),
                "System.DateTimeOffset" => ((DateTimeOffset)entry.Value!).ToString("O", CultureInfo.InvariantCulture),
                "System.DateOnly" => ((DateOnly)entry.Value!).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
                "System.TimeOnly" => ((TimeOnly)entry.Value!).ToString("HH:mm:ss", CultureInfo.InvariantCulture),
                null => string.Empty,
                // Invariant, so a number keeps its decimal point on a comma-decimal host: JavaScript reads
                // "1,5" as text, which turns a double field into a string field.
                _ => AttributesDictionary.ToInvariantText(entry.Value)
            };
            writer.WriteStartObject();
            writer.WriteString("key", entry.Key);
            writer.WriteString("value", stringVal);
            writer.WriteString("valueType", valueType);
            writer.WriteEndObject();
        }

        writer.WriteEndArray();
    }
}