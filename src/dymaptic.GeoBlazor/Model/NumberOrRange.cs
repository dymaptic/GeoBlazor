namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Union of a single value and a <c>[min, max]</c> range of values
/// </summary>
/// <remarks>
///     Set exactly one of <see cref="Number" /> and <see cref="Range" />. The generated value this type stands in
///     for is ArcGIS's <c>number | [number, number]</c>, and <see cref="Serialization.UnionConverter{T}" /> writes
///     the first non-null arm in declaration order, so a value with both set loses its range.
/// </remarks>
[JsonConverter(typeof(UnionConverter<NumberOrRange>))]
public record NumberOrRange
{
    /// <summary>
    ///     Parameterless Constructor
    /// </summary>
    public NumberOrRange()
    {

    }

    /// <summary>
    ///     Constructor with params
    /// </summary>
    /// <param name="number">
    ///     The single value
    /// </param>
    /// <param name="range">
    ///     The range of values, as <c>[min, max]</c>
    /// </param>
    public NumberOrRange(double? number = null, IReadOnlyCollection<double>? range = null)
    {
        Number = number;
        Range = range;
    }

    /// <summary>
    ///     The single value
    /// </summary>
    public double? Number { get; set; }

    /// <summary>
    ///     The range of values, as <c>[min, max]</c>
    /// </summary>
    /// <exception cref="ArgumentException">
    ///     The value is not exactly two numbers. The declared range is the tuple <c>[number, number]</c>, so a
    ///     range of any other length describes nothing ArcGIS reads.
    /// </exception>
    /// <remarks>
    ///     The pair is copied, so a caller that keeps the list it passed cannot grow it into a length this property
    ///     has already validated.
    /// </remarks>
    public IReadOnlyCollection<double>? Range
    {
        get => _range;
        set
        {
            if (value is { Count: not 2 })
            {
                throw new ArgumentException(
                    $"A range is a [min, max] pair, so it holds exactly two numbers, not {value.Count}.",
                    nameof(value));
            }

            _range = value is null ? null : [.. value];
        }
    }

    private IReadOnlyCollection<double>? _range;
}
