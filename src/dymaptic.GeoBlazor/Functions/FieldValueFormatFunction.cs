namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.fieldvalueformatfunction">GeoBlazor Docs</a>
///     Custom function for rendering cell content. Accepts a string, number, an HTML element or equivalent node type (e.g. a <a target="_blank" href="https://developers.arcgis.com/calcite-design-system/components/">Calcite component</a>).
/// </summary>
/// <param name="attachments">
///     _(Since 4.31)_ A reference to attachments for the associated feature.
/// </param>
/// <param name="column">
///     A reference to this specific Column.
/// </param>
/// <param name="feature">
///     A reference to the feature represented by the associated row.
/// </param>
/// <param name="field">
///     The field associated with the column.
/// </param>
/// <param name="index">
///     Index of the associated row being rendered.
/// </param>
/// <param name="relatedRecords">
///     _(Since 4.31)_ A reference to related records for the associated feature.
/// </param>
/// <param name="value">
///     Current projected value of the cell.
/// </param>
/// <param name="virtualIndex">
///     _(Since 4.31)_ Virtual index of the associated row being rendered. Unlike <c>index</c>, a row's <c>virtualIndex</c> changes as the table scrolls. The first row in the DOM has a <c>virtualIndex</c> of 0. As rows are added/removed from the DOM, the virtual index adjusts before it renders. This can help with performance when rendering large datasets.
/// </param>
public delegate Task<FieldValueFormatFunctionValue> FieldValueFormatFunction(IReadOnlyCollection<AttachmentInfo>? attachments,
    Column column,
    Graphic feature,
    Field? field,
    int index,
    IReadOnlyCollection<RelatedRecordInfo>? relatedRecords,
    string value,
    int virtualIndex);

