namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.getvertexreshapeprovider">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="feature">
///     No description available.
/// </param>
/// <param name="vertices">
///     No description available.
/// </param>
public delegate Task<ConnectedReshapeProvider> GetVertexReshapeProvider(ReshapeFeature feature,
    IReadOnlyCollection<VertexInfo> vertices);