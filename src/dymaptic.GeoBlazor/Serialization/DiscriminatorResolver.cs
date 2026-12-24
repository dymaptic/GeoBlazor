using System.Collections.Concurrent;
using System.Runtime.CompilerServices;


namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Resolves the concrete implementing type of a polymorphic union from the JSON "type" discriminator.
/// </summary>
internal static class DiscriminatorResolver
{
    internal static Type? Resolve(IReadOnlyList<Type> possibleTypes, string typeString)
    {
        foreach (Type t in possibleTypes.OrderByDescending(InheritanceDepth))
        {
            if (t is { IsAbstract: true } or { IsInterface: true } || t.ContainsGenericParameters)
            {
                continue;
            }

            try
            {
                if (GetDiscriminator(t) is { } discriminator
                    && IsMatch(discriminator.Value, discriminator.PropertyType, typeString))
                {
                    return t;
                }
            }
            catch (Exception exception) when (!IsFatal(exception))
            {
                // A malformed candidate must not prevent another union member from being selected.
            }
        }

        return null;
    }

    // A type's discriminator is a constant getter, so it is read once per type and reused. Unions are resolved on
    // every event that carries one, such as a Sketch create event on each pointer move while drawing.
    private static Discriminator? GetDiscriminator(Type t)
    {
        return discriminators.GetOrAdd(t, ReadDiscriminator);
    }

    private static Discriminator? ReadDiscriminator(Type t)
    {
        if (t.GetProperty("Type") is not { SetMethod: null } typeProp)
        {
            return null;
        }

        try
        {
            // A positional record has no parameterless constructor: read its getter from an uninitialized instance.
            // Checking first, instead of letting Activator throw MissingMethodException, keeps the debugger's
            // first-chance exception log quiet and skips an exception per probe.
            object probe = t.GetConstructor(Type.EmptyTypes) is not null
                ? Activator.CreateInstance(t)!
                : RuntimeHelpers.GetUninitializedObject(t);

            return typeProp.GetValue(probe) is { } raw ? new Discriminator(raw, typeProp.PropertyType) : null;
        }
        catch (Exception exception) when (!IsFatal(exception))
        {
            // A malformed candidate must not prevent another union member from being selected.
            return null;
        }
    }

    private static bool IsFatal(Exception exception)
    {
        for (Exception? current = exception; current is not null; current = current.InnerException)
        {
            if (current is OutOfMemoryException or StackOverflowException or AccessViolationException)
            {
                return true;
            }
        }

        return false;
    }

    private static bool IsMatch(object raw, Type propertyType, string typeString)
    {
        if (raw is string s)
        {
            // Compare the two spellings without the kebab transform: a record whose Type is a string
            // constant writes it in Pascal case (nameof(...)), while the wire discriminator is kebab.
            // Dropping the separators and comparing case-insensitively covers both, and covers the
            // already-kebab value through the direct equality above.
            return s == typeString
                || string.Equals(s.Replace("-", string.Empty), typeString.Replace("-", string.Empty),
                    StringComparison.OrdinalIgnoreCase);
        }

        if (raw is not Enum)
        {
            return false;
        }

        string name = raw.ToString()!;
        Type enumType = Nullable.GetUnderlyingType(propertyType) ?? propertyType;

        // The discriminator on the wire is the member's [EnumMember] literal, so match it the way every
        // other wire read does rather than by comparing the member name.
        return name == typeString
            || (enumType.IsEnum
                && typeString.TryFromWireValue(enumType, out object? parsed)
                && Equals(parsed, raw));
    }

    private static int InheritanceDepth(Type t)
    {
        var depth = 0;

        for (Type? b = t.BaseType; b is not null; b = b.BaseType)
        {
            depth++;
        }

        return depth;
    }

    private static readonly ConcurrentDictionary<Type, Discriminator?> discriminators = new();

    private sealed record Discriminator(object Value, Type PropertyType);
}