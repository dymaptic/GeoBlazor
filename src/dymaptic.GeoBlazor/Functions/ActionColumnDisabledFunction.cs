namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.actioncolumndisabledfunction">GeoBlazor Docs</a>
///     The function that is called when determining if an action should be disabled.
/// </summary>
/// <param name="feature">
///     The feature to use when determining if the action should be disabled.
/// </param>
/// <param name="index">
///     The row's index position when determining if the action should be disabled.
/// </param>
public delegate Task<bool> ActionColumnDisabledFunction(Graphic feature,
    int index);

