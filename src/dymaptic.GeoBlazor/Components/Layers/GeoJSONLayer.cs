namespace dymaptic.GeoBlazor.Components.Layers;

public partial class GeoJSONLayer
{


    /// <inheritdoc />
    public override LayerType Type => LayerType.GeoJSON;

    /// <inheritdoc />
    public string FeatureTableLayerType => Type.ToString();

    /// <summary>
    ///     HttpClient for fetching GeoJSON content from a URL.
    /// </summary>
    [Inject]
    [JsonIgnore]
    public HttpClient HttpClient { get; set; } = null!; // can't use `required` with [JsonIgnore]

    /// <summary>
    ///     If the GeoJSON source contains style information such as in the <a target="_blank" href="https://wiki.openstreetmap.org/wiki/Geojson_CSS">OpenStreetMap GeoJSON CSS</a> spec or the <a target="_blank" href="https://github.com/mapbox/simplestyle-spec/tree/master/1.1.0">Mapbox SimpleStyle</a> spec, this property must be set to determine whether to apply those styles to the features.
    /// </summary>
    /// <remarks>
    ///     The check that looks for style information in the source runs only when the pre-parse runs, which is
    ///     when this property is <c>true</c> or when <see cref="SourceJSON"/> is set without a <see cref="Url"/>.
    ///     A layer that carries only a <see cref="Url"/> and leaves this property unset renders with ArcGIS's own
    ///     default styling, and no <see cref="GeoJSONLayerException"/> is raised for it.
    /// </remarks>
    [Parameter]
    [JsonIgnore]
    public bool? ApplyStyles { get; set; }

    /// <summary>
    ///     The deserialized collection of <see cref="Graphic"/> features parsed from the GeoJSON content.
    /// </summary>
    [ArcGISProperty]
    [JsonIgnore]
    public IReadOnlyList<Graphic> Features { get; private set; } = [];

    /// <summary>
    ///     The GeoJSON content as a string. Can be set directly or fetched from the <see cref="Url"/> property.
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore]
    [RequiredProperty(nameof(Url))]
    public string? SourceJSON { get; set; }

    /// <summary>
    ///     The value <see cref="SourceJSON"/> ships to JavaScript. The layer's wrapper builds a blob URL from the
    ///     text only when no <see cref="Url"/> is set, so a layer that has a URL would otherwise send the whole file
    ///     for nothing. A <c>JsonIgnore</c> condition cannot read another property, so the conditional value lives
    ///     in its own member and <see cref="SourceJSON"/> stays a plain .NET property.
    /// </summary>
    /// <remarks>
    ///     The setter restores <see cref="SourceJSON"/> when the layer is deserialized, which keeps a layer with no
    ///     <see cref="Url"/> intact through a caller's own <c>JsonSerializer</c> round trip. A layer that sets both
    ///     a <see cref="Url"/> and <see cref="SourceJSON"/> still loses the text on a round trip, because the getter
    ///     deliberately withholds it on the way out.
    /// </remarks>
    [JsonInclude]
    [JsonPropertyName("sourceJSON")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    internal string? SerializedSourceJSON
    {
        get => string.IsNullOrEmpty(Url) ? SourceJSON : null;
        init => SourceJSON = value;
    }

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Layers.GeoJSONLayer.html#geojsonlayerurl-property">GeoBlazor Docs</a>
    ///     The URL of the GeoJSON file.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GeoJSONLayer.html#url">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [RequiredProperty(nameof(SourceJSON))]
    [CodeGenerationIgnore]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public virtual string Url { get; set; } = null!;

    /// <inheritdoc />
    public override async Task Load(IJSRuntime jsRuntime, JsModuleManager jsModuleManager,
        CancellationToken cancellationToken)
    {
        if (NeedsPreParsing)
        {
            await ParseJSON();
        }

        await base.Load(jsRuntime, jsModuleManager, cancellationToken);
    }

    /// <inheritdoc />
    public override async Task Load(CancellationToken cancellationToken)
    {
        if (NeedsPreParsing)
        {
            await ParseJSON();
        }

        await base.Load(cancellationToken);
    }

    /// <inheritdoc />
    public override async Task Load()
    {
        if (NeedsPreParsing)
        {
            await ParseJSON();
        }

        await base.Load();
    }

    /// <summary>
    ///     Method for pre-parsing the GeoJSON content from the <see cref="Url"/> or <see cref="SourceJSON"/> properties before sending to ArcGIS. This is called automatically when the <see cref="GeoJSONLayer"/> is added in markup or when layer.Load() is called. If the layer is added to the map in code, this method or load should be called first.
    /// </summary>
    /// <remarks>
    ///     <para>
    ///         A call to this method always parses, so it stays the way to fill <see cref="Features"/>,
    ///         <see cref="SourceJSON"/> and the object id field in .NET for a layer that ArcGIS loads from a
    ///         <see cref="Url"/>. The automatic calls behind markup rendering and <see cref="Load()"/> are the ones
    ///         that skip the work, and they skip it because it changes nothing the map renders.
    ///     </para>
    ///     <para>
    ///         The automatic parse runs only when it changes what ArcGIS renders: when <see cref="ApplyStyles"/>
    ///         is <c>true</c>, or when <see cref="SourceJSON"/> supplies the content and there is no
    ///         <see cref="Url"/> for the layer to load by itself. With a <see cref="Url"/> and no styling, the
    ///         ArcGIS layer downloads and parses that URL in its own worker, so the .NET copy of the work changes
    ///         nothing and is skipped.
    ///     </para>
    ///     <para>
    ///         A skipped parse leaves <see cref="Features"/> empty, leaves the object id field unset instead of
    ///         forcing it to <c>__ObjectID</c>, and does not check the source for style information, so the
    ///         "style information but no <see cref="ApplyStyles"/>" error cannot be raised for such a layer.
    ///     </para>
    ///     <para>
    ///         The automatic parse does not run while the component is prerendering, because that instance is
    ///         discarded. The interactive instance parses instead.
    ///     </para>
    /// </remarks>
    public async Task ParseJSON()
    {
        if (_parsed || (string.IsNullOrEmpty(Url) && string.IsNullOrEmpty(SourceJSON)))
        {
            return;
        }

        try
        {
            _parsed = true;
            if (string.IsNullOrEmpty(SourceJSON))
            {
                // Fetch GeoJSON content from URL
                HttpResponseMessage response = await HttpClient.GetAsync(Url);
                response.EnsureSuccessStatusCode();

                string content = await response.Content.ReadAsStringAsync();
                SourceJSON = content;
            }

            // Deserialize GeoJSON
            GeoJSONFeatureCollection? geoJsonFeatureCollection =
                JsonSerializer.Deserialize<GeoJSONFeatureCollection>(SourceJSON,
                    GeoBlazorSerialization.JsonSerializerOptions);

            if (geoJsonFeatureCollection?.Features == null || geoJsonFeatureCollection.Features.Count == 0)
            {
                return;
            }

            // Check for styles and ApplyStyles property
            if (geoJsonFeatureCollection.Style is not null
                || geoJsonFeatureCollection.Features.Any(f =>
                    f.Style is not null || f.Properties is not null
                    && f.Properties.Keys.Any(k => GeoJSONStyle.StyleProperties.Contains(k))))
            {
                // styles found in the collection or features
                if (ApplyStyles is null)
                {
                    throw new GeoJSONLayerException(
                        "The GeoJSON source contains style information, but the ApplyStyles property is not set. Please set ApplyStyles parameter/property to true or false.");
                }
            }

            List<Graphic> graphics = [];
            List<UniqueValueInfo> uniqueValueInfos = [];
            bool hasObjectIdField = !string.IsNullOrEmpty(ObjectIdField);
            GeoJSONFeature first = geoJsonFeatureCollection.Features[0];
            hasObjectIdField = hasObjectIdField && first.Properties is not null
                && first.Properties!.ContainsKey(ObjectIdField!);

            if (!hasObjectIdField)
            {
                ObjectIdField = "__ObjectID";
            }
            int index = 1;

            GeoJSONStyle? collectionStyle = geoJsonFeatureCollection.Style;

            foreach (GeoJSONFeature feature in geoJsonFeatureCollection.Features)
            {
                // Create geometry from GeoJSON geometry
                Geometry? geometry = CreateGeometryFromGeoJson(feature.Geometry);
                if (geometry == null) continue;

                Symbol symbol;

                string? name = feature.Properties?.GetValueOrDefault("name")?.ToString()
                    ?? feature.Properties?.GetValueOrDefault("title")?.ToString();

                if (ApplyStyles == true)
                {
                    // Extract GeoJSON CSS styling from properties if it is not in the "Style" property
                    GeoJSONStyle geoJsonStyle = feature.Style ?? ExtractGeoJsonStyle(feature.Properties);

                    // Create symbol based on geometry type and style
                    symbol = CreateSymbolFromStyle(geometry, geoJsonStyle, collectionStyle)
                        ?? GetDefaultSymbolForGeometry(feature.Geometry!.Type.ToLowerInvariant());
                }
                else
                {
                    symbol = GetDefaultSymbolForGeometry(feature.Geometry!.Type.ToLowerInvariant());
                }

                // Set attributes for the graphic
                AttributesDictionary attributes = feature.Properties != null
                    ? new AttributesDictionary(feature.Properties)
                    : new AttributesDictionary();

                int objectId;

                if (hasObjectIdField)
                {
                    int.TryParse(feature.Properties![ObjectIdField!]!.ToString(), out objectId);
                }
                else
                {
                    objectId = index++;
                    await attributes.AddOrUpdate(ObjectIdField ?? "__ObjectID", objectId);
                }

                // Create graphic
                var graphic = new Graphic(geometry, symbol, attributes: attributes);

                graphics.Add(graphic);

                // create unique value info for the symbol
                if (ApplyStyles == true)
                {
                    UniqueValueInfo uniqueValueInfo =
                        new UniqueValueInfo(name ?? objectId.ToString(), symbol, objectId.ToString());
                    uniqueValueInfos.Add(uniqueValueInfo);
                }
            }

            if (uniqueValueInfos.Count > 0)
            {
                Renderer = new UniqueValueRenderer(uniqueValueInfos: uniqueValueInfos, field: ObjectIdField!,
                    defaultLabel: Title);
            }

            // set the Features so that the layer is rendered when the map is rendered
            Features = graphics;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error parsing GeoJSON: {ex.Message}");

            throw;
        }
    }

    private Geometry? CreateGeometryFromGeoJson(GeoJSONGeometry? geoJsonGeometry)
    {
        if (geoJsonGeometry == null) return null;

        try
        {
            return geoJsonGeometry.Type.ToLower() switch
            {
                "point" => CreatePoint(geoJsonGeometry.Coordinates),
                "linestring" => CreatePolyline(geoJsonGeometry.Coordinates),
                "polygon" => CreatePolygon(geoJsonGeometry.Coordinates),
                "multipoint" => CreateMultipoint(geoJsonGeometry.Coordinates),
                _ => null
            };
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error creating geometry: {ex.Message}");
            return null;
        }
    }

    private Point CreatePoint(JsonElement coordinates)
    {
        double[] coords = coordinates.EnumerateArray().Select(c => c.GetDouble()).ToArray();
        return new Point(coords[0], coords[1]);
    }

    private Polyline CreatePolyline(JsonElement coordinates)
    {
        List<MapPath> paths = [];
        MapPath path = [];

        foreach (JsonElement coord in coordinates.EnumerateArray())
        {
            double[] coords = coord.EnumerateArray().Select(c => c.GetDouble()).ToArray();
            path.Add(new MapPoint(coords[0], coords[1]));
        }

        paths.Add(path);
        return new Polyline(paths);
    }

    private Polygon CreatePolygon(JsonElement coordinates)
    {
        List<MapPath> rings = [];

        foreach (JsonElement ring in coordinates.EnumerateArray())
        {
            MapPath ringPath = [];
            foreach (JsonElement coord in ring.EnumerateArray())
            {
                double[] coords = coord.EnumerateArray().Select(c => c.GetDouble()).ToArray();
                ringPath.Add(new MapPoint(coords[0], coords[1]));
            }
            rings.Add(ringPath);
        }

        return new Polygon(rings);
    }

    private Multipoint CreateMultipoint(JsonElement coordinates)
    {
        var points = new List<Point>();

        foreach (JsonElement coord in coordinates.EnumerateArray())
        {
            double[] coords = coord.EnumerateArray().Select(c => c.GetDouble()).ToArray();
            points.Add(new Point(coords[0], coords[1]));
        }

        return new Multipoint(points: points);
    }

    private Symbol GetDefaultSymbolForGeometry(string geometryType)
    {
        return geometryType switch
        {
            "point" => new SimpleMarkerSymbol(),
            "multipoint" => new SimpleMarkerSymbol(),
            "linestring" => new SimpleLineSymbol(),
            "polygon" => new SimpleFillSymbol(new Outline()),
            _ => throw new ArgumentOutOfRangeException($"Geometry type {geometryType} is not supported.")
        };
    }

    private GeoJSONStyle ExtractGeoJsonStyle(Dictionary<string, object?>? properties)
    {
        if (properties == null) return new GeoJSONStyle();

        return new GeoJSONStyle
        {
            Title = GetPropertyAsString(properties, "title"),
            Description = GetPropertyAsString(properties, "description"),
            MarkerSize = GetPropertyAsString(properties, "marker-size"),
            MarkerSymbol = GetPropertyAsString(properties, "marker-symbol"),
            MarkerColor = GetPropertyAsString(properties, "marker-color"),
            Stroke = GetPropertyAsString(properties, "stroke"),
            StrokeOpacity = GetPropertyAsDouble(properties, "stroke-opacity"),
            StrokeWidth = GetPropertyAsDouble(properties, "stroke-width"),
            StrokeLinecap = GetPropertyAsString(properties, "stroke-linecap"),
            StrokeLinejoin = GetPropertyAsString(properties, "stroke-linejoin"),
            StrokeDasharray = GetPropertyAsString(properties, "stroke-dasharray"),
            Fill = GetPropertyAsString(properties, "fill"),
            FillOpacity = GetPropertyAsDouble(properties, "fill-opacity"),
            Text = GetPropertyAsString(properties, "text"),
            FontSize = GetPropertyAsString(properties, "font-size"),
            FontWeight = GetPropertyAsString(properties, "font-weight"),
            FontStyle = GetPropertyAsString(properties, "font-style")
        };
    }

    private string? GetPropertyAsString(Dictionary<string, object?> properties, string key)
    {
        return properties.TryGetValue(key, out object? value) ? value?.ToString() : null;
    }

    private double? GetPropertyAsDouble(Dictionary<string, object?> properties, string key)
    {
        if (properties.TryGetValue(key, out object? value) && double.TryParse(value?.ToString(), out double doubleValue))
        {
            return doubleValue;
        }
        return null;
    }

    private Symbol? CreateSymbolFromStyle(Geometry geometry, GeoJSONStyle style, GeoJSONStyle? collectionStyle)
    {
        return geometry switch
        {
            Point => CreatePointSymbol(style, collectionStyle),
            Multipoint => CreatePointSymbol(style, collectionStyle),
            Polyline => CreateLineSymbol(style, collectionStyle),
            Polygon => CreateFillSymbol(style, collectionStyle),
            _ => null
        };
    }

    private SimpleMarkerSymbol CreatePointSymbol(GeoJSONStyle style, GeoJSONStyle? collectionStyle)
    {
        string? markerSize = style.MarkerSize ?? collectionStyle?.MarkerSize;
        Dimension? markerSizeDimension = markerSize switch
        {
            "small" => new Dimension(8),
            "medium" => new Dimension(12),
            "large" => new Dimension(16),
            null => null,
            _ => new Dimension(markerSize)
        };

        MapColor markerColor = new MapColor(style.MarkerColor ?? style.Fill
            ?? collectionStyle?.MarkerColor ?? collectionStyle?.Fill ?? "#7e7e7e");
        double? opacity = style.FillOpacity ?? collectionStyle?.FillOpacity;
        if (opacity is < 1)
        {
            markerColor = new MapColor(markerColor.RgbaValues![0], markerColor.RgbaValues![1],
                markerColor.RgbaValues![2], opacity.Value);
        }

        Outline outline = new Outline(CreateLineSymbol(style, collectionStyle));

        return new SimpleMarkerSymbol(outline, markerColor, markerSizeDimension);
    }

    private SimpleLineSymbol CreateLineSymbol(GeoJSONStyle style, GeoJSONStyle? collectionStyle)
    {
        MapColor strokeColor = new MapColor(style.Stroke ?? collectionStyle?.Stroke ?? "#555555");
        double strokeWidth = style.StrokeWidth ?? collectionStyle?.StrokeWidth ?? 0.75;
        LineCap strokeCap = style.StrokeLinecap switch
        {
            "round" => LineCap.Round,
            "square" => LineCap.Square,
            _ => LineCap.Butt
        };
        Join strokeJoin = style.StrokeLinejoin switch
        {
            "round" => Join.Round,
            "bevel" => Join.Bevel,
            _ => Join.Miter
        };
        string? strokeDasharray = style.StrokeDasharray ?? collectionStyle?.StrokeDasharray;
        LineStyle strokeLineStyle = LineStyle.Solid;

        if (strokeDasharray is not null)
        {
            strokeDasharray = strokeDasharray.Replace(",", "").Replace(" ", "");
            strokeLineStyle = strokeDasharray switch
            {
                "4" => LineStyle.Dash,
                "4313" => LineStyle.DashDot,
                "12" => LineStyle.Dot,
                "83" => LineStyle.LongDash,
                "8313" => LineStyle.LongDashDot,
                "831313" => LineStyle.LongDashDotDot,
                "41" => LineStyle.ShortDash,
                "4111" => LineStyle.ShortDashDot,
                "411111" => LineStyle.ShortDashDotDot,
                "1" => LineStyle.ShortDot,
                _ => LineStyle.Solid
            };
        }

        return new SimpleLineSymbol(strokeColor, strokeWidth, strokeLineStyle, strokeCap, strokeJoin);
    }

    private SimpleFillSymbol CreateFillSymbol(GeoJSONStyle style, GeoJSONStyle? collectionStyle)
    {
        MapColor fillColor = new MapColor(style.Fill ?? collectionStyle?.Fill ?? "#ffffff");
        double? fillOpacity = style.FillOpacity ?? collectionStyle?.FillOpacity;
        if (fillOpacity is < 1)
        {
            fillColor = new MapColor(fillColor.RgbaValues![0], fillColor.RgbaValues![1], fillColor.RgbaValues![2],
                fillOpacity.Value);
        }
        Outline outline = new Outline(CreateLineSymbol(style, collectionStyle));
        return new SimpleFillSymbol(outline, fillColor);
    }

    /// <inheritdoc />
    protected override async Task OnInitializedAsync()
    {
        // This method only runs for a component bound to a renderer, so RendererInfo is safe to read here, and a
        // non-interactive renderer is exactly the prerender pass whose output is replaced by the interactive
        // instance. A layer constructed in code reaches the parse through Load() instead of this path, where no
        // renderer exists to ask. An explicit ParseJSON() call never comes through here, so a caller asking for
        // the parse still gets its results.
        if (NeedsPreParsing && RendererInfo.IsInteractive)
        {
            await ParseJSON();
        }

        await base.OnInitializedAsync();
    }

    /// <summary>
    ///     Whether downloading and parsing the source in .NET changes the map. GeoBlazor owns the styling when
    ///     <see cref="ApplyStyles"/> is <c>true</c>, and owns the content when <see cref="SourceJSON"/> is supplied
    ///     with no <see cref="Url"/>. Otherwise ArcGIS loads the URL itself and the .NET copy of the work is lost.
    /// </summary>
    private bool NeedsPreParsing => ApplyStyles == true || string.IsNullOrEmpty(Url);

    private bool _parsed;
}