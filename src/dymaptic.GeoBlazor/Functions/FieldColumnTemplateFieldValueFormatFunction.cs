namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.fieldcolumntemplatefieldvalueformatfunction">GeoBlazor Docs</a>
///     No description available.
/// </summary>
/// <param name="column">
///     Gets the column object associated with the field being formatted in the template.
/// </param>
/// <param name="feature">
///     Gets the graphic feature that contains the field value being formatted.
/// </param>
/// <param name="field">
///     Gets the field definition object for the field whose value is being formatted.
/// </param>
/// <param name="index">
///     Gets the zero-based index position of the row in the field column template.
/// </param>
/// <param name="value">
///     Gets the string representation of the field value to be formatted.
/// </param>
public delegate Task<FieldColumnTemplateFieldValueFormatFunctionValue> FieldColumnTemplateFieldValueFormatFunction(Column column,
    Graphic feature,
    Field? field,
    int index,
    string? value);