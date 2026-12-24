namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.tickcreatedfunction">GeoBlazor Docs</a>
///     Function that fires each time a tick is created. It provides you access to each tick
///     element so you can add custom CSS and attach event listeners to individual ticks. This function should be set to the
///     <c>tickCreatedFunction</c> property of the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/Slider/types/#TickConfig">TickConfig</a>.
/// </summary>
/// <param name="value">
///     No description available.
/// </param>
/// <param name="tickElement">
///     No description available.
/// </param>
/// <param name="labelElement">
///     No description available.
/// </param>
public delegate Task TickCreatedFunction(double value,
    ElementReference? tickElement,
    ElementReference? labelElement);

