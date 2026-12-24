namespace dymaptic.GeoBlazor.Interfaces;

[JsonConverter(typeof(MultiTypeConverter<ISmartMappingSliderBaseWidget>))]
public partial interface ISmartMappingSliderBaseWidget : IMapComponent
{
    // Add custom code to this file to override generated code

    /// <summary>
    ///     The histogram the slider renders behind its track, when one is set.
    /// </summary>
    HistogramConfig? HistogramConfig { get; set; }

    /// <summary>
    ///     A function that formats a value the user types.
    /// </summary>
    Expression<LabelFormatFunction>? OnInputFormatFunction { get; set; }

    /// <summary>
    ///     A function that parses a value the user types.
    /// </summary>
    Expression<InputParseFunction>? OnInputParseFunction { get; set; }

    /// <summary>
    ///     A function that formats a label the slider renders.
    /// </summary>
    Expression<LabelFormatFunction>? OnLabelFormatFunction { get; set; }

    /// <summary>
    ///     The upper bound of the slider.
    /// </summary>
    double? Max { get; set; }

    /// <summary>
    ///     The lower bound of the slider.
    /// </summary>
    double? Min { get; set; }

    /// <summary>
    ///     The number of decimal places a thumb value rounds to.
    /// </summary>
    double? Precision { get; set; }

    /// <summary>
    ///     Asynchronously set the value of the HistogramConfig property after render.
    /// </summary>
    Task SetHistogramConfig(HistogramConfig? value);

    /// <summary>
    ///     Asynchronously set the value of the Max property after render.
    /// </summary>
    Task SetMax(double? value);

    /// <summary>
    ///     Asynchronously set the value of the Min property after render.
    /// </summary>
    Task SetMin(double? value);

    /// <summary>
    ///     Asynchronously set the value of the Precision property after render.
    /// </summary>
    Task SetPrecision(double? value);

    /// <summary>
    ///     Asynchronously retrieve the current value of the HistogramConfig property.
    /// </summary>
    Task<HistogramConfig?> GetHistogramConfig();

    /// <summary>
    ///     Asynchronously retrieve the current value of the Max property.
    /// </summary>
    Task<double?> GetMax();

    /// <summary>
    ///     Asynchronously retrieve the current value of the Min property.
    /// </summary>
    Task<double?> GetMin();

    /// <summary>
    ///     Asynchronously retrieve the current value of the Precision property.
    /// </summary>
    Task<double?> GetPrecision();

    /// <summary>
    ///     Emitted when the user changes a thumb value.
    /// </summary>
    EventCallback<ThumbChangeEvent> OnThumbChange { get; set; }

    /// <summary>
    ///     Emitted when the user drags a thumb.
    /// </summary>
    EventCallback<ThumbDragEvent> OnThumbDrag { get; set; }
}
