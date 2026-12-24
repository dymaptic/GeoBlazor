namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.featuretabletitlefunction">GeoBlazor Docs</a>
///     A custom function used to replace the title for the FeatureTable. This is useful in situations where it may be necessary to dynamically update titles based on the current state of the table.
/// </summary>
public delegate Task<string> FeatureTableTitleFunction();

