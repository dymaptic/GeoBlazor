namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.featuretabledescriptionfunction">GeoBlazor Docs</a>
///     A custom function used to replace the description for the FeatureTable. This is useful in situations where it may be necessary to dynamically update descriptions based on the current state of the table.
/// </summary>
public delegate Task<string> FeatureTableDescriptionFunction();

