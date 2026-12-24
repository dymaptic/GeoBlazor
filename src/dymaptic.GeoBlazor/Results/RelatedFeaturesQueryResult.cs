namespace dymaptic.GeoBlazor.Results;

/// <summary>
///     Represents the result of a query for related features, grouped by the source layer or table objectIds.
/// </summary>
public class RelatedFeaturesQueryResult : Dictionary<long, FeatureSet?>;