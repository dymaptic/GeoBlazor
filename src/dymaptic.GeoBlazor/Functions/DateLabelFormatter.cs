namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.datelabelformatter">GeoBlazor Docs</a>
///     This function is used by the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/widgets/TimeSlider/#labelFormatFunction">labelFormatFunction</a>
///     property to specify custom formatting and styling of the min, max and
///     extent labels of the time slider widget.
/// </summary>
/// <param name="value">
///     No description available.
/// </param>
/// <param name="type">
///     No description available.
/// </param>
/// <param name="element">
///     No description available.
/// </param>
/// <param name="layout">
///     No description available.
/// </param>
public delegate Task DateLabelFormatter(IReadOnlyCollection<NumberOrDate> value,
    LabelType type,
    ElementReference element,
    DateLabelFormatterLayout layout);

