namespace dymaptic.GeoBlazor.Components;

/// <summary>
///     The FeatureLayer shape without its type discriminator, used where a union member must not carry one.
/// </summary>
[SuppressMessage("Style", "IDE1006:Naming Styles",
    Justification = "The name mirrors the ArcGIS `__FeatureLayerSansType` union-intermediate that the "
        + "code generator keys off (`__<Type>SansType`); renaming it would break generation.")]
public partial class __FeatureLayerSansType
{
    // Add custom code to this file to override generated code

}