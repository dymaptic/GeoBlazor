namespace dymaptic.GeoBlazor.Options;

/// <summary>
///     Options to specify what is included in or excluded from the hitTest.
/// </summary>
[CodeGenerationIgnore]
public record HitTestOptions
{
    /// <summary>
    ///     The layers, sublayers and graphics to include in the hitTest, matching ArcGIS's <c>include</c> option.
    ///     Combined with the Ids in <see cref="IncludeByGeoBlazorId" />, <see cref="IncludeLayersByArcGISId" /> and
    ///     <see cref="IncludeGraphicsByArcGISId" />. All layers and graphics will be included if nothing is specified.
    /// </summary>
    [JsonConverter(typeof(HitTestItemsToIdsConverter))]
    public IReadOnlyCollection<IHitTestItem>? Include { get; set; }

    /// <summary>
    ///     The layers, sublayers and graphics to exclude from the hitTest, matching ArcGIS's <c>exclude</c> option.
    ///     Combined with the Ids in <see cref="ExcludeByGeoBlazorId" />, <see cref="ExcludeLayersByArcGISId" /> and
    ///     <see cref="ExcludeGraphicsByArcGISId" />. No layers or graphics will be excluded if nothing is specified.
    /// </summary>
    [JsonConverter(typeof(HitTestItemsToIdsConverter))]
    public IReadOnlyCollection<IHitTestItem>? Exclude { get; set; }

    /// <summary>
    ///     A list of layers and/or graphics GeoBlazor Ids (Guid) to include in the hitTest. All layers and graphics will be included if include is not specified.
    /// </summary>
    public IEnumerable<Guid>? IncludeByGeoBlazorId { get; set; }

    /// <summary>
    ///     A list of layer ArcGIS Ids (aka FIELDID or OBJECTID) to include in the hitTest. All layers and graphics will be included if include is not specified.
    /// </summary>
    public IEnumerable<string>? IncludeLayersByArcGISId { get; set; }

    /// <summary>
    ///     A list of graphic ArcGIS OBJECTID attributes to include in the hitTest. All layers and graphics will be included if include is not specified.
    /// </summary>
    public IEnumerable<ObjectId>? IncludeGraphicsByArcGISId { get; set; }

    /// <summary>
    ///     A list of layers and/or graphics GeoBlazor Ids (Guid) to exclude from the hitTest. No layers or graphics will be excluded if exclude is not specified.
    /// </summary>
    public IEnumerable<Guid>? ExcludeByGeoBlazorId { get; set; }

    /// <summary>
    ///     A list of layer ArcGIS Ids (aka FIELDID or OBJECTID) to exclude in the hitTest. No layers and graphics will be excluded if exclude is not specified.
    /// </summary>
    public IEnumerable<string>? ExcludeLayersByArcGISId { get; set; }

    /// <summary>
    ///     A list of graphic ArcGIS OBJECTID attributes to exclude in the hitTest. No layers and graphics will be excluded if exclude is not specified.
    /// </summary>
    public IEnumerable<ObjectId>? ExcludeGraphicsByArcGISId { get; set; }
}