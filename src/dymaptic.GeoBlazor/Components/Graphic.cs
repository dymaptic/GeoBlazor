using ComponentsParameterValue = Microsoft.AspNetCore.Components.ParameterValue;


namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class Graphic : IEquatable<Graphic>, IProtobufSerializable<GraphicSerializationRecord>
{
    /// <summary>
    ///     Parameterless constructor for use as a Razor Component.
    /// </summary>
    [ActivatorUtilitiesConstructor]
    [CodeGenerationIgnore]
    public Graphic()
    {
        Attributes.OnChange = OnAttributesChanged;
        ToSerializationRecord();
    }

    /// <summary>
    ///     Constructor for use in C# code.
    /// </summary>
    /// <param name="geometry">
    ///     The geometry that defines the graphic's location.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#geometry">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="symbol">
    ///     The [Symbol](https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-Symbol.html) for the graphic.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#symbol">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="popupTemplate">
    ///     The template for displaying content in a [Popup](https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Popup.html) when the graphic is selected.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#popupTemplate">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="attributes">
    ///     Name-value pairs of fields and field values associated with the graphic.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#attributes">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="visible">
    /// </param>
    /// <param name="legendLabel">
    /// </param>
    /// <param name="aggregateGeometries">
    ///     The aggregateGeometries contains spatial aggregation geometries when [statistics](https://developers.arcgis.com/javascript/latest/api-reference/esri-rest-support-StatisticDefinition.html#statisticType) query is executed with `envelope-aggregate`, `centroid-aggregate` and/or `convex-hull-aggregate` statistics type.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#aggregateGeometries">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    /// <param name="origin">
    ///     Returns information about an origin of a graphic if applicable.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#origin">ArcGIS Maps SDK for JavaScript</a>
    /// </param>
    [CodeGenerationIgnore]
    public Graphic(Geometry? geometry = null,
        Symbol? symbol = null,
        PopupTemplate? popupTemplate = null,
        AttributesDictionary? attributes = null,
        bool? visible = null,
        string? legendLabel = null,
        string? aggregateGeometries = null,
        GraphicOrigin? origin = null)
    {
        AllowRender = false;
#pragma warning disable BL0005
        Geometry = geometry;
        Symbol = symbol;
        PopupTemplate = popupTemplate;

        if (attributes is not null)
        {
            Attributes = attributes;
        }

        Visible = visible;
        LegendLabel = legendLabel;
        AggregateGeometries = aggregateGeometries;
        Origin = origin;
#pragma warning restore BL0005
        Attributes.OnChange = OnAttributesChanged;
        ToSerializationRecord();
    }

    /// <summary>
    ///     Override the equality operator to compare two <see cref = "Graphic"/> objects.
    /// </summary>
    public static bool operator ==(Graphic? left, Graphic? right)
    {
        return Equals(left, right);
    }

    /// <summary>
    ///     Override the inequality operator to compare two <see cref = "Graphic"/> objects.
    /// </summary>
    public static bool operator !=(Graphic? left, Graphic? right)
    {
        return !Equals(left, right);
    }

    /// <inheritdoc />
    public bool Equals(Graphic? other)
    {
        if (other is null) return false;
        if (ReferenceEquals(this, other)) return true;

        if (IsRenderedBlazorComponent)
        {
            if (!other.IsRenderedBlazorComponent)
            {
                return false;
            }
        }

        return Equals(Id, other.Id);
    }

    /// <inheritdoc/>
    public override async ValueTask DisposeAsync()
    {
        await base.DisposeAsync();

        try
        {
            if (CoreJsModule is not null)
            {
                await CoreJsModule.InvokeVoidAsync("disposeGraphic", Id);
            }
        }
        catch (TaskCanceledException)
        {
            // user cancelled
        }
        catch (JSDisconnectedException)
        {
            // lost connection (page navigation)
        }
        catch (JSException)
        {
            // instance already destroyed
        }
    }


    /// <inheritdoc />
    public virtual GraphicSerializationRecord ToProtobuf()
    {
        _serializationRecord = new GraphicSerializationRecord(Id.ToString(), Geometry?.ToProtobuf(),
            Symbol?.ToProtobuf(), PopupTemplate?.ToProtobuf(),
            Attributes.ToProtobufArray(), Visible,
            AggregateGeometries is null ? null : JsonSerializer.Serialize(AggregateGeometries),
            Origin?.ToProtobuf(), LayerId?.ToString(), ViewId?.ToString());

        return _serializationRecord;
    }

    /// <inheritdoc/>
    public override async Task SetParametersAsync(ParameterView parameters)
    {
        foreach (ComponentsParameterValue parameterValue in parameters)
        {
            if (parameterValue is { Name: nameof(Attributes), Value: AttributesDictionary attributeDictionary })
            {
                if (!Attributes.Equals(attributeDictionary))
                {
                    Attributes = attributeDictionary;
                    _updateAttributes = true;
                }

                Attributes.OnChange ??= OnAttributesChanged;

                break;
            }
        }

        await base.SetParametersAsync(parameters);
    }


    #region Public Methods

    /// <summary>
    ///     <a target="_blank" href="https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.Graphic.html#graphicgetglobalid-method">GeoBlazor Docs</a>
    ///     Returns the Global ID of the feature associated with the graphic, if it exists.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#getGlobalId">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task<string?> GetGlobalId()
    {
        if (CoreJsModule is null)
        {
            return null;
        }

        return await CoreJsModule.InvokeAsync<string?>("getGraphicGlobalId", CancellationTokenSource.Token, Id,
            (object)this);
    }

    #endregion

    /// <inheritdoc />
    public override bool Equals(object? obj)
    {
        if (obj is null) return false;
        if (ReferenceEquals(this, obj)) return true;
        if (obj.GetType() != GetType()) return false;

        return Equals((Graphic)obj);
    }

    /// <inheritdoc />
    public override int GetHashCode()
    {
        return Id.GetHashCode();
    }

    /// <inheritdoc/>
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        await base.OnAfterRenderAsync(firstRender);

        if (CoreJsModule is not null)
        {
            if (_updateSymbol)
            {
                _updateSymbol = false;
                await SetSymbol(Symbol!);
            }

            if (_updateGeometry)
            {
                _updateGeometry = false;
                await SetGeometry(Geometry!);
            }

            if (_updatePopupTemplate)
            {
                _updatePopupTemplate = false;
                await SetPopupTemplate(PopupTemplate!);
            }

            if (_updateAttributes)
            {
                _updateAttributes = false;
                await OnAttributesChanged();
            }
        }
    }

    internal GraphicSerializationRecord ToSerializationRecord(bool refresh = false)
    {
        if (_serializationRecord is null || refresh)
        {
            return ToProtobuf();
        }

        return _serializationRecord;
    }

    private async Task OnAttributesChanged()
    {
        if (CoreJsModule is null) return;

        await CoreJsModule.InvokeVoidAsync("setGraphicAttributes", CancellationTokenSource.Token, Id,
            Attributes, LayerId, View?.Id);
        ToSerializationRecord(true);
    }

    private GraphicSerializationRecord? _serializationRecord;
    private bool _updateGeometry;
    private bool _updateSymbol;
    private bool _updatePopupTemplate;
    private bool _updateAttributes;


    #region public properties

    /// <summary>
    ///     Name-value pairs of fields and field values associated with the graphic.
    /// </summary>
    /// <remarks>
    ///     This collection should only be set via the constructor or as a markup parameter/attribute. To add or remove members, use the methods defined in <see cref = "AttributesDictionary"/>
    /// </remarks>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public AttributesDictionary Attributes { get; set; } = new();


    /// <summary>
    ///     Copies the values a JavaScript readback reported onto this graphic, so a layer that already holds it can
    ///     refresh it in place instead of replacing the instance the application is holding.
    /// </summary>
    /// <param name="reported">The graphic deserialized from the JavaScript readback.</param>
    /// <remarks>
    ///     Only what a readback actually carries is copied. The popup template, the render state and anything else
    ///     that exists only on this instance stay as they are, which is the point of refreshing in place.
    /// </remarks>
    internal void CopyValuesFromJavaScript(Graphic reported)
    {
#pragma warning disable BL0005
        Geometry = reported.Geometry;
        Symbol = reported.Symbol;
        Visible = reported.Visible;
        AggregateGeometries = reported.AggregateGeometries;

        if (reported.Attributes.Count > 0)
        {
            // Reconcile rather than replace: a readback carries attribute values as the JavaScript types it could
            // see, so it reports a DateOnly and a TimeOnly as a DateTime, and a DateTime as epoch milliseconds.
            // Replacing the dictionary handed the application those lossier values, which changed the type of its
            // own attributes after an unrelated read (a hit test was enough). The merge goes into a copy so a
            // dictionary the application shares between graphics keeps its own values and its own OnChange.
            AttributesDictionary reconciled = Attributes.CopyShallow();
            reconciled.MergeFromJavaScriptReadback(reported.Attributes);
            Attributes = reconciled;
            Attributes.OnChange = OnAttributesChanged;
        }
#pragma warning restore BL0005
    }


    /// <summary>
    ///     Legend label override for this graphic in the Graphics Legend Widget.
    ///     Supports attribute substitution using the syntax {attributeName}.
    /// </summary>
    [Parameter]
    [JsonIgnore]
    public string? LegendLabel { get; set; }


    /// <summary>
    ///     Indicates whether the graphic refers to an aggregate, or <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-support-FeatureReductionCluster.html">cluster</a> graphic.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#isAggregate">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    [JsonInclude]
    public bool? IsAggregate { get; protected set; }

    #endregion


    #region Property Getters

    /// <summary>
    ///     Retrieves the <see cref = "Geometry"/> from the rendered graphic.
    /// </summary>
    [CodeGenerationIgnore]
    public async Task<Geometry?> GetGeometry()
    {
        if (CoreJsModule is not null)
        {
            // The readback graphic holds the JavaScript side weakly, so a graphic nothing else displays can be
            // collected; the C# copy is the authority then, and a null result must not erase it.
            Geometry? rendered = await CoreJsModule.InvokeAsync<Geometry?>("getGraphicGeometry",
                CancellationTokenSource.Token, Id, LayerId, View?.Id);

            Geometry = rendered ?? Geometry;
        }

        return Geometry;
    }

    /// <summary>
    ///     Gets the current <see cref = "Symbol"/> for the object.
    /// </summary>
    [CodeGenerationIgnore]
    public async Task<Symbol?> GetSymbol()
    {
        if (CoreJsModule is not null)
        {
            // Same rule as GetGeometry: a collected graphic must not erase the C# copy.
            Symbol? rendered = await CoreJsModule.InvokeAsync<Symbol?>("getGraphicSymbol",
                CancellationTokenSource.Token, Id, LayerId, View?.Id);

            Symbol = rendered ?? Symbol;
        }

        return Symbol;
    }

    /// <summary>
    ///     Retrieves the <see cref = "PopupTemplate"/> from the rendered graphic.
    /// </summary>
    [CodeGenerationIgnore]
    public async Task<PopupTemplate?> GetPopupTemplate()
    {
        if (CoreJsModule is not null)
        {
            // Same rule as GetGeometry: a collected graphic must not erase the C# copy. A readback graphic never
            // carried its popup template into C# (buildDotNetGraphic copies geometry, symbol and attributes), so a
            // template that only ever existed in JavaScript is lost once the graphic is collected.
            PopupTemplate? rendered = await CoreJsModule.InvokeAsync<PopupTemplate?>("getGraphicPopupTemplate",
                CancellationTokenSource.Token, Id, LayerId, View?.Id);

            PopupTemplate = rendered ?? PopupTemplate;
        }

        return PopupTemplate;
    }

    /// <summary>
    ///     Retrieves the <see cref = "Layer"/> from the rendered graphic.
    /// </summary>
    [CodeGenerationIgnore]
    public override Task<ILayer?> GetLayer()
    {
        return Task.FromResult<ILayer?>(Parent as Layer);
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the AggregateGeometries property.
    /// </summary>
    [CodeGenerationIgnore]
    public async Task<object?> GetAggregateGeometries()
    {
        if (CoreJsModule is null)
        {
            return AggregateGeometries;
        }

        // A graphic is held weakly, so the DTO is what lets JavaScript rebuild one the collector took.
        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id, (object)this, nameof(Graphic));
        }

        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return AggregateGeometries;
        }

        // get the property value
        string? result = await JsComponentReference!.InvokeAsync<string?>("getProperty",
            CancellationTokenSource.Token, "aggregateGeometries");

        if (result is not null)
        {
#pragma warning disable BL0005
            AggregateGeometries = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(AggregateGeometries)] = AggregateGeometries;
        }

        return AggregateGeometries;
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the IsAggregate property.
    /// </summary>
    [CodeGenerationIgnore]
    public async Task<bool?> GetIsAggregate()
    {
        if (CoreJsModule is null)
        {
            return IsAggregate;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id, (object)this, nameof(Graphic));
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return IsAggregate;
        }

        // get the property value
        JsNullableBoolWrapper? result = await CoreJsModule!.InvokeAsync<JsNullableBoolWrapper?>(
            "getNullableValueTypedProperty",
            CancellationTokenSource.Token, JsComponentReference, "isAggregate");

        if (result is { Value: not null })
        {
#pragma warning disable BL0005
            IsAggregate = result.Value.Value;
#pragma warning restore BL0005
            ModifiedParameters[nameof(IsAggregate)] = IsAggregate;
        }

        return IsAggregate;
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Origin property.
    /// </summary>
    [CodeGenerationIgnore]
    public async Task<GraphicOrigin?> GetOrigin()
    {
        if (CoreJsModule is null)
        {
            return Origin;
        }

        // get the property value
        GraphicOrigin? result = await JsComponentReference!.InvokeAsync<GraphicOrigin?>("getProperty",
            CancellationTokenSource.Token, "origin");

        if (result is not null)
        {
#pragma warning disable BL0005
            Origin = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Origin)] = Origin;
        }

        return Origin;
    }

    #endregion


    #region Property Setters

    /// <summary>
    ///     Sets the <see cref = "Geometry"/> on the rendered graphic.
    /// </summary>
    /// <param name="geometry"></param>
    [CodeGenerationIgnore]
    public async Task SetGeometry(Geometry geometry)
    {
        Geometry = geometry;

        if (CoreJsModule is not null)
        {
            await CoreJsModule.InvokeVoidAsync("setGraphicGeometry", Id, LayerId, View?.Id,
                Geometry.ToProtobuf());
        }
        else
        {
            _updateGeometry = true;
        }

        _serializationRecord = null;
        ToSerializationRecord();
    }

    /// <summary>
    ///     Sets the <see cref = "Symbol"/> for the object.
    /// </summary>
    /// <param name="symbol">
    ///     The <see cref = "Symbol"/> for the object.
    /// </param>
    [CodeGenerationIgnore]
    public async Task SetSymbol(Symbol symbol)
    {
        Symbol = symbol;

        if (CoreJsModule is not null)
        {
            await CoreJsModule.InvokeVoidAsync("setGraphicSymbol", Id, Symbol.ToProtobuf(),
                LayerId, View?.Id);
        }
        else
        {
            _updateSymbol = true;
        }

        _serializationRecord = null;
        ToSerializationRecord();
    }

    /// <summary>
    ///     Sets the <see cref = "PopupTemplate"/> on the rendered graphic.
    /// </summary>
    /// <param name="popupTemplate">
    ///     The <see cref = "PopupTemplate"/> for displaying content in a Popup when the graphic is selected.
    /// </param>
    [CodeGenerationIgnore]
    public async Task SetPopupTemplate(PopupTemplate popupTemplate)
    {
        if (PopupTemplate is not null)
        {
            await PopupTemplate.DisposeAsync();
        }

        PopupTemplate = popupTemplate;
        PopupTemplate.UpdateGeoBlazorReferences(CoreJsModule!, View, this, Layer);

        if (CoreJsModule is not null)
        {
            await CoreJsModule.InvokeVoidAsync("setGraphicPopupTemplate", Id,
                PopupTemplate.ToProtobuf(), PopupTemplate.DotNetComponentReference, LayerId, View?.Id);
        }
        else
        {
            _updatePopupTemplate = true;
        }

        _serializationRecord = null;
        ToSerializationRecord();
    }

    /// <summary>
    ///    Asynchronously set the value of the AggregateGeometries property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    [CodeGenerationIgnore]
    public async Task SetAggregateGeometries(string? value)
    {
#pragma warning disable BL0005
        AggregateGeometries = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(AggregateGeometries)] = value;

        if (CoreJsModule is null)
        {
            return;
        }

        JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>("getJsComponent",
            CancellationTokenSource.Token, Id, (object)this, nameof(Graphic));

        if (JsComponentReference is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token,
            JsComponentReference, "aggregateGeometries", value);
    }

    /// <summary>
    ///    Asynchronously set the value of the Origin property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    [CodeGenerationIgnore]
    public async Task SetOrigin(GraphicOrigin? value)
    {
#pragma warning disable BL0005
        Origin = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Origin)] = value;

        if (CoreJsModule is null)
        {
            return;
        }

        await CoreJsModule.InvokeVoidAsync("setGraphicOrigin", CancellationTokenSource.Token,
            Id, value, LayerId, ViewId);
    }

    #endregion


    #region Public Methods

    /// <summary>
    ///     Asynchronously retrieve the current value of the Attributes property.
    /// </summary>
    /// <remarks>
    ///     The generated copy of this method assigned the JavaScript dictionary to the graphic, which re-labelled the
    ///     application's own attribute values with the types JavaScript could see. It is owned here instead so the
    ///     readback goes through the same reconciliation the graphics refresh uses.
    /// </remarks>
    [CodeGenerationIgnore]
    public async Task<AttributesDictionary?> GetAttributes()
    {
        if (CoreJsModule is null) return Attributes;

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id, (object)this, nameof(Graphic));
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null) return Attributes;

        AttributesDictionary? rendered = await JsComponentReference.InvokeJsMethod<AttributesDictionary?>(
            GeoBlazorSerialization.GET_PROPERTY, nameof(Graphic), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token, "attributes");

        if (rendered is null) return Attributes;

        AttributesDictionary reconciled = Attributes.CopyShallow();
        reconciled.MergeFromJavaScriptReadback(rendered);
#pragma warning disable BL0005
        Attributes = reconciled;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Attributes)] = Attributes;
        Attributes.OnChange = OnAttributesChanged;

        return Attributes;
    }

    /// <summary>
    ///     Returns the value of the specified attribute.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#getAttribute">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="name">
    ///     The name of the attribute.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task<object?> GetAttribute(string name)
    {
        if (CoreJsModule is not null)
        {
            // A collected graphic returns null rather than an empty dictionary; keep the readback attributes then,
            // because assigning null here made the lookup below throw.
            AttributesDictionary? rendered = await CoreJsModule.InvokeAsync<AttributesDictionary?>(
                "getGraphicAttributes", CancellationTokenSource.Token, Id, LayerId, ViewId);

            if (rendered is not null)
            {
                // The same reconciliation the graphics refresh uses: reading an attribute back must not re-label
                // the caller's own values with the types JavaScript could see.
                AttributesDictionary reconciled = Attributes.CopyShallow();
                reconciled.MergeFromJavaScriptReadback(rendered);
                Attributes = reconciled;
                Attributes.OnChange = OnAttributesChanged;
            }
        }

        return Attributes.TryGetValue(name, out object? value) ? value : null;
    }

    /// <summary>
    ///     Returns the popup template applicable for the graphic.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#getEffectivePopupTemplate">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="defaultPopupTemplateEnabled">
    ///     Whether support for default popup templates is enabled. When true, a default popup template may be created automatically if neither the graphic nor its layer have a popup template defined.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task<PopupTemplate?> GetEffectivePopupTemplate(bool defaultPopupTemplateEnabled)
    {
        if (CoreJsModule is null) return null;

        return await CoreJsModule!.InvokeAsync<PopupTemplate?>("getEffectivePopupTemplate",
            CancellationTokenSource.Token,
            this,
            defaultPopupTemplateEnabled);
    }

    /// <summary>
    ///     Returns the Object ID of the feature associated with the graphic, if it exists.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#getObjectId">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task<ObjectId?> GetObjectId()
    {
        if (CoreJsModule is null) return null;

        // The DTO lets JavaScript rebuild a graphic that nothing displays and the collector has taken.
        return await CoreJsModule!.InvokeAsync<ObjectId?>("getObjectIdForGraphic",
            CancellationTokenSource.Token,
            Id, LayerId, ViewId, (object)this);
    }

    /// <summary>
    ///     Sets a new value to the specified attribute.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Graphic.html#setAttribute">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="name">
    ///     The name of the attribute to set.
    /// </param>
    /// <param name="newValue">
    ///     The new value to set on the named attribute.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task SetAttribute(string name,
        string newValue)
    {
        await Attributes.AddOrUpdate(name, newValue);

        if (CoreJsModule is not null)
        {
            await CoreJsModule.InvokeVoidAsync("setGraphicAttributes",
                CancellationTokenSource.Token, Id, Attributes, LayerId, ViewId);
        }
    }

    #endregion
}