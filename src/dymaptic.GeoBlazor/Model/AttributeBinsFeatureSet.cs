namespace dymaptic.GeoBlazor.Model;

public partial record AttributeBinsFeatureSet
{
    /// <summary>
    ///     The array of attribute bin graphics returned from a `queryAttributeBins()` operation.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-AttributeBinsFeatureSet.html#features">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public new IReadOnlyList<AttributeBinsGraphic>? Features { get; init; }
}