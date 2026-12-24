namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getfeaturereshapeprovider">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="features">
///     No description available.
/// </param>
public delegate Task<ConnectedReshapeProvider> GetFeatureReshapeProvider(IReadOnlyCollection<ReshapeFeature> features);