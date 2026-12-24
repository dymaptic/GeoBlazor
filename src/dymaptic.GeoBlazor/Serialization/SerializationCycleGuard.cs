namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
///     Bounds the nesting of GeoBlazor's custom converters and omits the back-references that would otherwise
///     recurse forever.
///     <para>
///         Every <c>Write</c> in <see cref="MapComponentConverter" />, <see cref="WidgetConverter" /> and
///         <see cref="MultiTypeConverter{T}" /> re-enters System.Text.Json with its own
///         <c>JsonSerializer.Serialize</c> call, and each of those calls starts a new write stack. That resets
///         both <c>JsonSerializerOptions.MaxDepth</c> tracking and the serializer's cycle detection, so a cyclic
///         object graph recursed until the process stack overflowed. A stack overflow cannot be caught, so it
///         killed the hosting Blazor circuit: on 2026-09-22 it ended the test web app mid-run and turned every
///         later test into a refused connection.
///     </para>
///     <para>
///         The cycle itself is a runtime back-reference, the same kind <see cref="Components.MapComponent" />
///         already drops with <c>[JsonIgnore]</c> on <c>View</c> and <c>Parent</c>. A component that is already
///         being written further up the chain is therefore written as <c>null</c> instead of being visited again;
///         the depth limit stays as a backstop for a graph that nests without repeating an instance.
///     </para>
/// </summary>
internal static class SerializationCycleGuard
{
    /// <summary>
    ///     The deepest converter nesting any real component graph produces. A view holds widgets, widgets hold a
    ///     few nested components; legitimate graphs stay well under ten levels.
    /// </summary>
    private const int MaxDepth = 32;

    /// <summary>
    ///     The converters only write inside a synchronous call, so the chain is thread-local rather than flowing.
    /// </summary>
    [ThreadStatic]
    private static List<Entry>? _chain;

    /// <summary>
    ///     Whether the instance is already being written by an outer call in this chain, which makes this
    ///     reference a cycle rather than a value.
    /// </summary>
    /// <param name="instance">The component about to be written.</param>
    public static bool IsAlreadyWriting(object? instance)
    {
        if (_chain is null || instance is null
            || !_chain.Any(e => ReferenceEquals(e.Instance, instance)))
        {
            return false;
        }

        // A back-reference that was dropped. Debug-only: it is expected in normal operation, and a support log
        // wants the guard's exception, not one line per reference. Raise this to Console.Error temporarily to
        // count how often a run drops a reference.
        Debug.WriteLine($"GeoBlazor serialization omitted a recursive reference to "
            + $"'{instance.GetType().Name}'. It is a back-reference, so the JSON is still valid.");

        return true;
    }

    /// <summary>
    ///     Records entry into a converter for the duration of the returned scope.
    /// </summary>
    /// <param name="instance">The value being written, tracked by reference to detect cycles.</param>
    /// <param name="typeName">The concrete type being written, used to report the chain.</param>
    /// <exception cref="JsonException">Thrown when the nesting limit is reached.</exception>
    public static IDisposable Enter(object? instance, string typeName)
    {
        _chain ??= [];

        if (_chain.Count >= MaxDepth)
        {
            string path = string.Join(" -> ", _chain.Select(e => e.TypeName).Append(typeName));

            throw new JsonException($"GeoBlazor serialization nested {MaxDepth} custom converters deep and was "
                + "aborted to avoid a stack overflow. The object graph being written very likely "
                + "contains a cycle. Converter chain: "
                + path);
        }

        _chain.Add(new Entry(instance, typeName));

        return new Scope();
    }

    private sealed record Entry(object? Instance, string TypeName);

    private sealed class Scope : IDisposable
    {
        public void Dispose()
        {
            if (_chain is { Count: > 0 })
            {
                _chain.RemoveAt(_chain.Count - 1);
            }
        }
    }
}