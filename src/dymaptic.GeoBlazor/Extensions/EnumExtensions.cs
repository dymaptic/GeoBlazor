namespace dymaptic.GeoBlazor.Extensions;

internal static class EnumExtensions
{
    /// <summary>
    ///     Returns the exact ArcGIS wire literal for an enum member, taken from its
    ///     <see cref="EnumMemberAttribute" />. The attribute is the only source, so an enum that
    ///     carries one literal per member needs no transform here. A member with no attribute
    ///     returns its own name, which is what the TypeScript-export enums write.
    ///     Shares its lookup cache with <see cref="EnumMemberConverter{T}" />, so both go through the
    ///     same reflection pass per enum type.
    /// </summary>
    public static string ToWireValue<T>(this T value) where T : struct, Enum
    {
        return EnumMemberValueCache<T>.ValueToLiteral.TryGetValue(value, out string? literal)
            ? literal
            : value.ToString();
    }

    /// <summary>
    ///     Parses an ArcGIS wire literal into its enum value. Matches against
    ///     <see cref="EnumMemberAttribute" /> values first, falling back to kebab-case member-name
    ///     parsing when no attribute matches. Callers that treat an unrecognized literal as unset want
    ///     <see cref="TryFromWireValue{T}" /> instead.
    /// </summary>
    /// <exception cref="ArgumentException">
    ///     The literal matches neither an annotated member nor a kebab-case member name.
    /// </exception>
    public static T FromWireValue<T>(this string wireValue) where T : struct, Enum
    {
        if (TryFromWireValue(wireValue, out T value))
        {
            return value;
        }

        throw new ArgumentException($"'{wireValue}' is not a wire value of {typeof(T).Name}.", nameof(wireValue));
    }

    /// <summary>
    ///     Parses an ArcGIS wire literal into a value of an enum type known only at runtime, for the
    ///     reflective reconstruction paths that cannot name the enum as a type argument. Callers that treat
    ///     an unrecognized literal as unset want <see cref="TryFromWireValue(string, Type, out object?)" />
    ///     instead.
    /// </summary>
    /// <exception cref="ArgumentException">
    ///     The literal matches neither an annotated member nor a kebab-case member name.
    /// </exception>
    public static object FromWireValue(this string wireValue, Type enumType)
    {
        if (TryFromWireValue(wireValue, enumType, out object? value))
        {
            return value!;
        }

        throw new ArgumentException($"'{wireValue}' is not a wire value of {enumType.Name}.", nameof(wireValue));
    }

    /// <summary>
    ///     Tries to parse an ArcGIS wire literal into its enum value, for callers that leave the target
    ///     unset rather than faulting when the literal is unrecognized. A null literal is one of the
    ///     unrecognized cases; an empty literal is only unrecognized when no member declares it as its
    ///     literal, because <c>IntervalNodeSign.NoSign</c> legitimately crosses the wire as an empty string.
    /// </summary>
    public static bool TryFromWireValue<T>(this string? wireValue, out T value) where T : struct, Enum
    {
        value = default;

        if (wireValue is null)
        {
            return false;
        }

        if (EnumMemberValueCache<T>.LiteralToValue.TryGetValue(wireValue, out T annotated))
        {
            value = annotated;

            return true;
        }

        if (wireValue.Length == 0)
        {
            return false;
        }

        return Enum.TryParse(wireValue.KebabToPascalCase(), true, out value);
    }

    /// <summary>
    ///     Tries to parse an ArcGIS wire literal into a value of an enum type known only at runtime, for
    ///     the reflective reconstruction paths that cannot name the enum as a type argument. A null literal
    ///     is one of the unrecognized cases; an empty literal is only unrecognized when no member declares
    ///     it, for the reason <see cref="TryFromWireValue{T}(string?, out T)" /> gives.
    /// </summary>
    public static bool TryFromWireValue(this string? wireValue, Type enumType, out object? value)
    {
        value = null;

        if (wireValue is null)
        {
            return false;
        }

        if (EnumMemberLookup.For(enumType).LiteralToValue.TryGetValue(wireValue, out value))
        {
            return true;
        }

        if (wireValue.Length == 0)
        {
            return false;
        }

        return enumType.IsEnum && Enum.TryParse(enumType, wireValue.KebabToPascalCase(), true, out value);
    }
}