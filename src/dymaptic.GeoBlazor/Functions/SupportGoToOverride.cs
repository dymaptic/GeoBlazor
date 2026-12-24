namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.supportgotooverride">GeoBlazor Docs</a>
///     The following properties define a <c>goTo</c> override function.
///     <para><a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/MapView/">MapView</a> or <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/SceneView/">SceneView</a> where the navigation takes place.
///     parameters to pass to the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/MapView/#goTo">MapView's goTo()</a>
///     or <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/views/SceneView/#goTo">SceneView's goTo()</a> method.
///     since 5.0</para>
/// </summary>
/// <param name="view">
///     No description available.
/// </param>
/// <param name="goToParameters">
///     No description available.
/// </param>
public delegate Task SupportGoToOverride(View view,
    IGoToParameters goToParameters);

