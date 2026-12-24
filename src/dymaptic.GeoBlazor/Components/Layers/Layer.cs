namespace dymaptic.GeoBlazor.Components.Layers;

[JsonConverter(typeof(LayerConverter))]
public abstract partial class Layer : ILayer
{
    /// <summary>
    ///     Used internally to identify the sub type of Layer
    /// </summary>
    public abstract LayerType Type { get; }

    /// <summary>
    ///     For layers that are public and throw an error when given an ApiKey or Token,
    ///     this setting allows you to exclude the ApiKey or Token from this layer's request.
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public bool? ExcludeApiKey { get; set; }

    /// <summary>
    ///     Indicates whether the layer's resources have loaded.
    ///     default false
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-Layer.html#loaded">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [JsonInclude]
    [CodeGenerationIgnore]
    public bool? Loaded { get; internal set; }


    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.layers.layer#layer.opacity-property">GeoBlazor Docs</a>
    ///     The opacity of the layer.
    ///     default 1
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-Layer.html#opacity">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <remarks>
    ///     Hand-written override of the generated property. It defaults to null so an unset opacity is not sent and
    ///     ArcGIS keeps the opacity the service or portal item defines (a feature service's drawingInfo transparency,
    ///     for example). A default of 1 overrode that on every layer declared in markup. Null never serializes as
    ///     <c>opacity: 0</c>, which is what the old non-nullable <c>double</c> did. It is nullable to match the ArcGIS
    ///     <c>number | null</c> type and the layer capability interfaces.
    /// </remarks>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public double? Opacity { get; set; }


    /// <summary>
    ///     Represents the view for a single layer after it has been added to either a MapView or a SceneView.
    /// </summary>
    [JsonIgnore]
    public LayerView? LayerView { get; internal set; }


    /// <summary>
    ///     If the layer is added to the <see cref="Basemap"/>, this flag identifies the layer as a reference layer, which will sit on top of other layers to add labels.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-Basemap.html#referenceLayers">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    [CodeGenerationIgnore]
    public bool? IsBasemapReferenceLayer { get; set; }


    /// <summary>
    ///     Marks an incoming layer loaded from a service or Javascript source.
    /// </summary>
    public bool Imported { get; set; }

    /// <inheritdoc />
    public override async ValueTask DisposeAsync()
    {
        try
        {
            if (AbortManager is not null)
            {
                await AbortManager.DisposeAsync();
            }

            if (LayerView is not null)
            {
                await LayerView.DisposeAsync();
            }

            if (JsComponentReference is not null)
            {
                try
                {
                    await JsComponentReference.DisposeAsync();
                }
                catch (JSDisconnectedException)
                {
                    // ignore, we have disconnected from the JS runtime
                }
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

        await base.DisposeAsync();
    }

    /// <summary>
    ///     Loads the resources referenced by this class. This method automatically executes for a View and all of the resources it references in Map if the view is constructed with a map instance.
    ///     This method must be called by the developer when accessing a resource that will not be loaded in a View.
    ///     The load() method only triggers the loading of the resource the first time it is called. The subsequent calls
    ///     return the same promise.
    /// </summary>
    /// <param name="jsRuntime">
    ///     The dependency-injected Blazor IJSRuntime instance to connect to JavaScript.
    /// </param>
    /// <param name="jsModuleManager">
    ///     The dependency-injected GeoBlazor JsModuleManager instance to load JavaScript modules.
    /// </param>
    /// <param name="cancellationToken">
    ///     A cancellation token to cancel the operation.
    /// </param>
    [CodeGenerationIgnore]
    public virtual async Task Load(IJSRuntime jsRuntime, JsModuleManager jsModuleManager,
        CancellationToken cancellationToken)
    {
        JsRuntime ??= jsRuntime;
        JsModuleManager ??= jsModuleManager;

        await Load(cancellationToken);
    }

    /// <summary>
    ///     Loads the resources referenced by this class. This method automatically executes for a View and all of the resources it references in Map if the view is constructed with a map instance.
    ///     This method must be called by the developer when accessing a resource that will not be loaded in a View.
    ///     The load() method only triggers the loading of the resource the first time it is called. The subsequent calls
    ///     return the same promise.
    /// </summary>
    [CodeGenerationIgnore]
    public virtual Task Load()
    {
        return Load(CancellationToken.None);
    }

    /// <summary>
    ///     Loads the resources referenced by this class. This method automatically executes for a View and all of the resources it references in Map if the view is constructed with a map instance.
    ///     This method must be called by the developer when accessing a resource that will not be loaded in a View.
    ///     The load() method only triggers the loading of the resource the first time it is called. The subsequent calls
    ///     return the same promise.
    /// </summary>
    /// <remarks>
    ///     It's possible to provide a signal to stop being interested into a Loadable instance load status. When the signal is aborted, the instance does not stop its loading process, only cancelLoad can abort it.
    /// </remarks>
    [CodeGenerationIgnore]
    public virtual async Task Load(CancellationToken cancellationToken)
    {
        // Every generated layer method calls Load first. Once the layer is loaded and built in JavaScript, a second
        // load has nothing to do, and running it in full sent the whole layer to JavaScript and read it back on
        // every call (92 KB each way for a FeatureLayer with a full field list). The AbortManager condition keeps
        // the skip from bypassing the one thing Load initializes and the hand-written FetchImage methods read: a
        // layer added in code is loaded by the view, so it never runs OnAfterRender or a full Load.
        if ((LoadStatus == Enums.LoadStatus.Loaded) && JsComponentReference is not null
            && AbortManager is { Disposed: false })
        {
            return;
        }

        if (CoreJsModule is null)
        {
            if (JsModuleManager is not null && JsRuntime is not null)
            {
                // rendered object, but not ready yet
                CoreJsModule = await JsModuleManager.GetCoreJsModule(JsRuntime, cancellationToken);
            }
            else
            {
                throw new InvalidOperationException(
                    "Layers not defined in a Map or in Blazor Markup must be loaded with a JsModuleManager and IJSRuntime. Use the Load overload which takes these parameters.");
            }
        }

        AbortManager = new AbortManager(CoreJsModule!);
        IJSObjectReference abortSignal = await AbortManager!.CreateAbortSignal(cancellationToken);

        // ensure protobuf is loaded for returning graphics in queries
        await CoreJsModule!.InvokeVoidAsync("loadProtobuf", cancellationToken);

        await CoreJsModule.InvokeAsync<IJSObjectReference>("buildJsLayer",

            // ReSharper disable once RedundantCast
            cancellationToken, (object)this, Id, View?.Id);

        JsComponentReference ??=
            await CoreJsModule.InvokeAsync<IJSObjectReference?>("getJsComponent", cancellationToken, Id);

        Layer? deserializedLayer = await JsComponentReference!.InvokeJsMethod<Layer?>(
            nameof(Load), nameof(Layer), View?.QueryResultsMaxSizeLimit,
            cancellationToken, abortSignal);

        if (deserializedLayer is null)
        {
            throw new InvalidOperationException($"Could not load layer of type {GetType().Name}");
        }

        CopyLoadedProperties(deserializedLayer);
        await RetainReadbackRegistrationsAsync();
        await UpdateFromJavaScript(deserializedLayer);
        await AbortManager.DisposeAbortController(cancellationToken);
    }

    /// <inheritdoc/>
    public override async ValueTask Refresh()
    {
        if (MapRendered)
        {
            await UpdateLayer();
        }

        await base.Refresh();
    }

    /// <inheritdoc />
    [JSInvokable]
    public override async ValueTask<MapComponent?> OnJsComponentCreated(IJSObjectReference jsComponentReference,
        IJSStreamReference jsonStreamReference)
    {
        Layer? renderedLayer = await base.OnJsComponentCreated(jsComponentReference, jsonStreamReference) as Layer;

        if (renderedLayer is not null)
        {
            await UpdateFromJavaScript(renderedLayer);
        }

        return renderedLayer;
    }

    /// <inheritdoc />
    public override async Task SetParametersAsync(ParameterView parameters)
    {
        IReadOnlyDictionary<string, object?> dictionary = parameters.ToDictionary();
        await base.SetParametersAsync(parameters);

        bool layerChanged = false;

        if (PreviousParameters is not null && MapRendered)
        {
            foreach (KeyValuePair<string, object?> kvp in dictionary)
            {
                if (kvp.Key is nameof(View) or nameof(MapRendered)
                    || (kvp.Value?.GetType().Name.Contains("EventCallback") ?? false))
                {
                    continue;
                }

                if (!PreviousParameters.TryGetValue(kvp.Key, out object? previousValue))
                {
                    if (MapRendered)
                    {
                        await UpdateLayer();
                    }

                    break;
                }

                if (previousValue is null)
                {
                    if (kvp.Value is not null)
                    {
                        if (MapRendered)
                        {
                            await UpdateLayer();
                        }

                        break;
                    }

                    // both null, no change
                    continue;
                }

                Type paramType = previousValue.GetType();

                if (paramType.IsArray)
                {
                    Array prevArray = (Array)previousValue;
                    Array currArray = (Array)kvp.Value!;

                    if (prevArray.Length != currArray.Length)
                    {
                        if (MapRendered)
                        {
                            await UpdateLayer();
                        }

                        break;
                    }

                    for (int i = 0; i < prevArray.Length; i++)
                    {
                        if (!Equals(prevArray.GetValue(i), currArray.GetValue(i)))
                        {
                            if (MapRendered)
                            {
                                await UpdateLayer();
                                layerChanged = true;
                            }

                            break;
                        }
                    }

                    if (layerChanged) break;
                }
                else if (paramType.IsGenericType && previousValue is ICollection prevCollection)
                {
                    ICollection currCollection = (ICollection)kvp.Value!;

                    if (prevCollection.Count != currCollection.Count)
                    {
                        if (MapRendered)
                        {
                            await UpdateLayer();
                        }

                        break;
                    }

                    IEnumerator prevEnumerator = prevCollection.GetEnumerator();
                    using var prevEnumerator1 = prevEnumerator as IDisposable;
                    IEnumerator currEnumerator = currCollection.GetEnumerator();
                    using var currEnumerator1 = currEnumerator as IDisposable;

                    while (prevEnumerator.MoveNext() && currEnumerator.MoveNext())
                    {
                        if (!Equals(prevEnumerator.Current, currEnumerator.Current))
                        {
                            if (MapRendered)
                            {
                                await UpdateLayer();
                            }

                            break;
                        }
                    }
                }
                else if (!kvp.Value?.Equals(previousValue) ?? true)
                {
                    if (MapRendered)
                    {
                        await UpdateLayer();
                    }

                    break;
                }
            }
        }

        PreviousParameters = dictionary.ToDictionary(kvp => kvp.Key, kvp => kvp.Value);
    }

    /// <summary>
    ///     Updates the layer internally. Not intended for public use.
    /// </summary>
    public async Task UpdateLayer()
    {
        if (JsComponentReference is null || CoreJsModule is null || !MapRendered || IsDisposed)
        {
            // don't update until the component has been returned from JavaScript
            return;
        }

        if (MapRendered && !_delayedUpdate)
        {
            // for components added after the map has rendered, wait one render cycle to get all children before updating
            _delayedUpdate = true;
            await InvokeAsync(StateHasChanged);

            return;
        }

        _delayedUpdate = false;

        // ReSharper disable once RedundantCast
        await JsComponentReference.InvokeAsync<string?>("updateComponent", CancellationTokenSource.Token,
            (object)this);
    }

    /// <inheritdoc />
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        await base.OnAfterRenderAsync(firstRender);

        if (_delayedUpdate)
        {
            await UpdateLayer();
        }
    }

    private static readonly string[] loadMetadataProperties =
    [
        nameof(FullExtent),
        "Fields",
        "SpatialReference"
    ];

    /// <summary>
    ///     Copies the loaded layer's service metadata back to this component without replacing the styling and
    ///     state components the page declared, such as its renderer or dimensional definitions. Scalar metadata
    ///     fills only where it was unset, and metadata-valued components such as fields and full extent are
    ///     opted in explicitly below.
    /// </summary>
    internal virtual void CopyLoadedProperties(Layer deserializedLayer)
    {
        CopyLoadMetadataProperties(deserializedLayer);

        foreach (string propertyName in loadMetadataProperties)
        {
            CopyReadbackProperty(deserializedLayer, propertyName);
        }
    }

    /// <summary>
    ///     Copies values from the rendered JavaScript layer back to the .NET implementation.
    /// </summary>
    /// <param name="renderedLayer">
    ///     The layer deserialized from JavaScript
    /// </param>
    internal virtual Task UpdateFromJavaScript(Layer renderedLayer)
    {
        // This is called after MapComponent.CopyProperties, so it should only be used for properties
        // that would fail to be copied by regular reflection-based copying.
        return Task.CompletedTask;
    }

    private bool _delayedUpdate;


    #region PropertySetters

    /// <summary>
    ///    Asynchronously set the value of the FullExtent property after render.
    /// </summary>
    public virtual async Task SetFullExtent(Extent? value)
    {
        FullExtent = value;
        ModifiedParameters["FullExtent"] = value;

        if (JsComponentReference is null)
        {
            return;
        }

        await JsComponentReference!.InvokeVoidAsync("setFullExtent",
            CancellationTokenSource.Token,
            value);
    }

    /// <summary>
    ///    Asynchronously set the value of the Opacity property after render.
    /// </summary>
    public async Task SetOpacity(double? value)
    {
        Opacity = value;
        ModifiedParameters["Opacity"] = value;

        if (JsComponentReference is null)
        {
            return;
        }

        await JsComponentReference!.InvokeVoidAsync("setProperty",
            CancellationTokenSource.Token,
            "opacity",
            value);
    }

    #endregion


    #region Property Getters

    /// <summary>
    ///     Asynchronously retrieve the current value of the FullExtent property.
    /// </summary>
    public async Task<Extent?> GetFullExtent()
    {
        if (JsComponentReference is null)
        {
            return null;
        }

        return await JsComponentReference!.InvokeAsync<Extent>("getFullExtent",
            CancellationTokenSource.Token);
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Opacity property.
    /// </summary>
    public async Task<double?> GetOpacity()
    {
        if (JsComponentReference is null)
        {
            return null;
        }

        return await JsComponentReference!.InvokeAsync<double>("getProperty",
            CancellationTokenSource.Token,
            "opacity");
    }

    #endregion
}