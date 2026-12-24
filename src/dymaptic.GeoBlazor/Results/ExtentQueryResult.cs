namespace dymaptic.GeoBlazor.Results;

/// <summary>
///     The return type for the ArcGIS <c>queryExtent</c> methods.
/// </summary>
/// <param name="Count">
///     The number of features that satisfy the input query.
/// </param>
/// <param name="Extent">
///     The extent of features that satisfy the query.
/// </param>
public record ExtentQueryResult(int Count, Extent? Extent);