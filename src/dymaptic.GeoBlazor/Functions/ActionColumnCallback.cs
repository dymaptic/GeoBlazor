namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.actioncolumncallback">GeoBlazor Docs</a>
///     Function called when an action is clicked or pressed.
/// </summary>
/// <param name="index">
///     The index of the associated row.
/// </param>
/// <param name="feature">
///     A reference to the associated feature.
/// </param>
/// <param name="native">
///     A reference to the interaction event.
/// </param>
public delegate Task ActionColumnCallback(int index,
    Graphic feature,
    ActionColumnCallbackParametersNative native);

