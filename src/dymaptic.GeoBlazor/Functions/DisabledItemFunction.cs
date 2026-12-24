namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.disableditemfunction">GeoBlazor Docs</a>
///     param params
/// </summary>
/// <param name="layer">
///     The layer associated with the template item.
/// </param>
/// <param name="template">
///     The associated <see cref="dymaptic.GeoBlazor.Components.FeatureTemplate">FeatureTemplate</see> for the item.
/// </param>
public delegate Task<bool> DisabledItemFunction(ILayerWithFeatureTemplatesUnion? layer,
    IAnyEditingTemplateInfo? template);

