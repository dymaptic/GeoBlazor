namespace dymaptic.GeoBlazor.Components.Layers;

public partial class GraphicsLayer
{



    /// <summary>
    ///     A collection of <see cref="Graphic" />s in the layer.
    /// </summary>
    [JsonConverter(typeof(GraphicsToSerializationConverter))]
    [CodeGenerationIgnore]
    public IReadOnlyCollection<Graphic> Graphics
    {
        get => _graphics;
        init => _graphics = [.. value];
    }

    /// <inheritdoc />
    public override LayerType Type => LayerType.Graphics;

    /// <inheritdoc />
    public override void ValidateRequiredChildren()
    {
        base.ValidateRequiredChildren();

        foreach (Graphic graphic in Graphics)
        {
            graphic.ValidateRequiredChildren();
        }
    }

    /// <summary>
    ///     Add a graphic to the current layer
    /// </summary>
    /// <param name="graphic">
    ///     The graphic to add
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public Task Add(Graphic graphic)
    {
        return Add([graphic]);
    }

    /// <summary>
    ///     Adds a collection of graphics to the graphics layer
    /// </summary>
    /// <param name="graphics">
    ///     The graphics to add
    /// </param>
    /// <param name="cancellationToken">
    ///     A CancellationToken to cancel the operation
    /// </param>
    [CodeGenerationIgnore]
    public async Task Add(IEnumerable<Graphic> graphics, CancellationToken cancellationToken = default)
    {
        AllowRender = false;
        var newGraphics = graphics.ToList();
        _graphics.UnionWith(newGraphics);

        foreach (Graphic graphic in newGraphics)
        {
            graphic.View = View;
            graphic.Layer = this;
            graphic.LayerId = Id;
            graphic.Parent = this;

            // A graphic added from code is not a rendered component graph, so nothing else walks it. Without this,
            // its Symbol, Geometry and PopupTemplate never get a parent, a layer or a view: MapComponent falls back
            // to Parent for CoreJsModule, so the children had none, and every generated mutator on them (a
            // CIMSymbol's SetData, a Graphic's SetSymbol, ...) returns at its own null check without reaching
            // JavaScript while the object itself is drawn. A graphic that arrives through markup gets exactly this
            // wiring from the parameter walk.
            if (CoreJsModule is not null)
            {
                graphic.UpdateGeoBlazorReferences(CoreJsModule, View, this, this);
            }
        }

        MapRenderRoot? root = OwningRoot;

        if (root is null || !root.MapRendered)
        {
            if (MapRendered)
            {
                await UpdateLayer();
            }

            UpdateState();

            return;
        }

        int chunkSize = root.GraphicSerializationChunkSize ?? (root.IsHybrid ? 100 : 200);
        AbortManager ??= new AbortManager(CoreJsModule!);
        IJSObjectReference abortSignal = await AbortManager!.CreateAbortSignal(cancellationToken);

        if (root.IsWebAssembly)
        {
            for (var index = 0; index < newGraphics.Count; index += chunkSize)
            {
                int skip = index;

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    return;
                }

                GraphicCollectionSerializationRecord collection =
                    new(newGraphics.Skip(skip).Take(chunkSize).Select(g => g.ToProtobuf()).ToArray());
                MemoryStream ms = new();
                Serializer.Serialize(ms, collection);

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    await ms.DisposeAsync();

                    return;
                }

                ms.Seek(0, SeekOrigin.Begin);

                ((IJSInProcessObjectReference)CoreJsModule!).InvokeVoid("addGraphicsSynchronously",
                    ms.ToArray(), root.ViewId, Id);
                await ms.DisposeAsync();
                await Task.Delay(1, cancellationToken);
            }
        }
        else if (root.IsHybrid)
        {
            // MAUI at least on windows seems to occasionally throw an exception when adding graphics from multiple threads
            for (var index = 0; index < newGraphics.Count; index += chunkSize)
            {
                int skip = index;

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    return;
                }

                GraphicCollectionSerializationRecord collection = new(newGraphics.Skip(skip)
                    .Take(chunkSize)
                    .Select(g => g.ToProtobuf())
                    .ToArray());
                MemoryStream ms = new();
                Serializer.Serialize(ms, collection);

                if (cancellationToken.IsCancellationRequested ||
                    CancellationTokenSource.Token.IsCancellationRequested)
                {
                    await ms.DisposeAsync();

                    return;
                }

                ms.Seek(0, SeekOrigin.Begin);
                using DotNetStreamReference streamRef = new(ms);

                await CoreJsModule!.InvokeVoidAsync("addGraphicsFromStream",
                    cancellationToken, streamRef, root.ViewId, abortSignal, Id);
            }
        }
        else
        {
            List<Task> serializationTasks = [];

            for (var index = 0; index < newGraphics.Count; index += chunkSize)
            {
                int skip = index;

                serializationTasks.Add(Task.Run(async () =>
                {
                    if (cancellationToken.IsCancellationRequested ||
                        CancellationTokenSource.Token.IsCancellationRequested)
                    {
                        return;
                    }

                    GraphicCollectionSerializationRecord collection = new(newGraphics.Skip(skip)
                        .Take(chunkSize)
                        .Select(g => g.ToProtobuf())
                        .ToArray());
                    MemoryStream ms = new();
                    Serializer.Serialize(ms, collection);

                    if (cancellationToken.IsCancellationRequested ||
                        CancellationTokenSource.Token.IsCancellationRequested)
                    {
                        await ms.DisposeAsync();

                        return;
                    }

                    ms.Seek(0, SeekOrigin.Begin);
                    using DotNetStreamReference streamRef = new(ms);

                    await CoreJsModule!.InvokeVoidAsync("addGraphicsFromStream",
                        cancellationToken, streamRef, root.ViewId, abortSignal, Id);
                }, cancellationToken));
            }

            await Task.WhenAll(serializationTasks);
        }
    }

    /// <summary>
    ///     Adds an array of graphics to the layer.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GraphicsLayer.html#addMany">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="graphics">
    ///     The graphic(s) to add to the layer.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public Task AddMany(IReadOnlyCollection<Graphic> graphics)
    {
        return Add(graphics);
    }

    /// <summary>
    ///     Remove a graphic from the current layer
    /// </summary>
    /// <param name="graphic">
    ///     The graphic to remove
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task Remove(Graphic graphic)
    {
        // best-effort; graphics created in JS were never added to this set
        _graphics.Remove(graphic);

        if (CoreJsModule is null)
        {
            return;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return;
        }

        AllowRender = false;

        try
        {
            await JsComponentReference!.InvokeVoidAsync("remove",
                CancellationTokenSource.Token,
                graphic);
        }
        finally
        {
            AllowRender = true;
        }
    }

    /// <summary>
    ///     Removes a set of graphics from the current layer
    /// </summary>
    /// <param name="graphics">
    ///     The graphics to remove
    /// </param>
    [CodeGenerationIgnore]
    public Task Remove(IReadOnlyCollection<Graphic> graphics)
    {
        return RemoveMany(graphics);
    }

    /// <summary>
    ///     Removes an array of graphics from the layer.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GraphicsLayer.html#removeMany">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="graphics">
    ///     The graphics to remove from the layer.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task RemoveMany(IReadOnlyCollection<Graphic> graphics)
    {
        AllowRender = false;
        _graphics.ExceptWith(graphics);

        if (CoreJsModule is null)
        {
            AllowRender = true;

            return;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            AllowRender = true;

            return;
        }

        try
        {
            await JsComponentReference!.InvokeVoidAsync("removeMany",
                CancellationTokenSource.Token,
                graphics);
        }
        finally
        {
            AllowRender = true;
        }
    }

    /// <summary>
    ///     Clears all the graphics from the layer.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-layers-GraphicsLayer.html#removeAll">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task RemoveAll()
    {
        AllowRender = false;
        _graphics.Clear();

        if (CoreJsModule is null)
        {
            AllowRender = true;

            return;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            AllowRender = true;

            return;
        }

        await JsComponentReference!.InvokeVoidAsync("removeAll",
            CancellationTokenSource.Token);
        AllowRender = true;
    }

    /// <summary>
    ///     Removes all graphics from the current layer
    /// </summary>
    [CodeGenerationIgnore]
    public Task Clear()
    {
        return RemoveAll();
    }

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Graphic graphic:
                await Add(graphic);

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Graphic graphic:
                if (_graphics.Remove(graphic) && CoreJsModule is not null && !graphic.IsDisposed)
                {
                    try
                    {
                        await CoreJsModule.InvokeVoidAsync("removeGraphic",
                            CancellationTokenSource.Token, graphic.Id);
                    }
                    catch
                    {
                        // object disposed
                    }
                }

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    /// <summary>
    ///     Registers a set of graphics that were created from JavaScript. A graphic the layer already holds under
    ///     the same id keeps its instance and takes the values JavaScript reported, so a refreshed graphic is
    ///     current without swapping out the object the application is holding.
    /// </summary>
    public void RegisterExistingGraphicsFromJavaScript(IEnumerable<Graphic> graphics)
    {
        foreach (Graphic graphic in graphics)
        {
            Graphic? existing = _graphics.FirstOrDefault(g => g.Id == graphic.Id);

            if (existing is not null)
            {
                // Replacing the entry would hand the application a copy built from a JavaScript readback: no
                // popup template, no handler state, no interop wiring, so its own setters would go silent.
                existing.CopyValuesFromJavaScript(graphic);

                continue;
            }

            _graphics.Add(graphic);
            graphic.Parent = this;
            graphic.View = View;
            graphic.Layer = this;
            graphic.LayerId = Id;

            // A graphic that arrives from JavaScript is not a rendered component graph either, so nothing else
            // walks it: without this its symbol, geometry and popup template never reach the interop modules.
            if (CoreJsModule is not null)
            {
                graphic.UpdateGeoBlazorReferences(CoreJsModule, View, this, this);
            }
        }
    }

    /// <summary>
    ///     Removes graphics that JavaScript removed from this layer, so <see cref="Graphics" /> stops reporting them.
    /// </summary>
    /// <param name="graphicIds">The GeoBlazor ids of the graphics that left the layer.</param>
    internal void UnregisterExistingGraphicsFromJavaScript(IEnumerable<string> graphicIds)
    {
        HashSet<Guid> removedIds = ParseGraphicIds(graphicIds);

        if (removedIds.Count == 0) return;

        _graphics.RemoveWhere(g => removedIds.Contains(g.Id));
    }

    /// <summary>
    ///     Removes every graphic JavaScript no longer reports on this layer. An undo or a redo changes the layer
    ///     without naming the graphics involved, so the whole set is reconciled instead of one graphic at a time.
    /// </summary>
    /// <param name="presentGraphicIds">The GeoBlazor ids of the graphics the layer now holds in JavaScript.</param>
    internal void RetainOnlyExistingGraphicsFromJavaScript(IEnumerable<string> presentGraphicIds)
    {
        HashSet<Guid> presentIds = ParseGraphicIds(presentGraphicIds);

        _graphics.RemoveWhere(g => !presentIds.Contains(g.Id));
    }

    private static HashSet<Guid> ParseGraphicIds(IEnumerable<string> graphicIds)
    {
        HashSet<Guid> parsedIds = [];

        foreach (string graphicId in graphicIds)
        {
            if (Guid.TryParse(graphicId, out Guid parsedId))
            {
                parsedIds.Add(parsedId);
            }
        }

        return parsedIds;
    }

    private readonly HashSet<Graphic> _graphics = [];
}

internal class GraphicsToSerializationConverter : JsonConverter<IReadOnlyCollection<Graphic>>
{
    public override IReadOnlyCollection<Graphic>? Read(ref Utf8JsonReader reader, Type typeToConvert,
        JsonSerializerOptions options)
    {
        if (reader.TokenType != JsonTokenType.StartArray)
        {
            return null;
        }

        List<Graphic> graphics = [];

        while (reader.Read())
        {
            if (reader.TokenType == JsonTokenType.EndArray)
            {
                break;
            }

            Graphic graphic = JsonSerializer.Deserialize<Graphic>(ref reader, options)!;
            graphics.Add(graphic);
        }

        return graphics;
    }

    public override void Write(Utf8JsonWriter writer, IReadOnlyCollection<Graphic> value, JsonSerializerOptions options)
    {
        writer.WriteStartArray();

        foreach (Graphic graphic in value)
        {
            JsonSerializer.Serialize(writer, graphic.ToSerializationRecord(true), options);
        }

        writer.WriteEndArray();
    }
}