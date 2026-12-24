namespace dymaptic.GeoBlazor.Components.Layers;

public partial class FeatureLayer
{
    /// <inheritdoc />
    public override LayerType Type => LayerType.Feature;

    /// <inheritdoc />
    public string FeatureTableLayerType => Type.ToString();


    /// <inheritdoc />
    public override void ValidateRequiredChildren()
    {

        if (Source is not null)
        {
            if (ObjectIdField is null)
            {
                throw new MissingConditionallyRequiredChildElementException(nameof(FeatureLayer),
                    nameof(Source), nameof(ObjectIdField));
            }

            if (GeometryType is null)
            {
                if (Source.Count > 0
                    && Source.Select(g => g.Geometry?.Type)
                        .Where(t => t != null)
                        .Distinct()
                        .ToList() is { Count: 1 } geometryTypes)
                {
                    GeometryType = geometryTypes[0] switch
                    {
                        Enums.GeometryType.Point => FeatureGeometryType.Point,
                        Enums.GeometryType.Multipoint => FeatureGeometryType.Multipoint,
                        Enums.GeometryType.Polyline => FeatureGeometryType.Polyline,
                        Enums.GeometryType.Polygon => FeatureGeometryType.Polygon,
                        Enums.GeometryType.Mesh => FeatureGeometryType.Mesh,
                        _ => null
                    };
                }

                if (GeometryType is null)
                {
                    throw new MissingConditionallyRequiredChildElementException(nameof(FeatureLayer),
                        nameof(Source), nameof(GeometryType));
                }
            }
        }

        FormTemplate?.ValidateRequiredChildren();

        // do last because we add GeometryType above if possible
        base.ValidateRequiredChildren();
    }

    /// <summary>
    ///     Add a graphic to the current layer's source
    /// </summary>
    /// <param name="graphic">
    ///     The graphic to add
    /// </param>
    /// <exception cref="InvalidOperationException">
    ///     If the layer is already loaded, you must use <see cref="ApplyEdits"/> to add graphics.
    /// </exception>
    public async Task Add(Graphic graphic)
    {
        if (JsComponentReference is not null)
        {
            await ApplyEdits(new EditingEdits { AddFeatures = [graphic] });

            return;
        }

        await RegisterChildComponent(graphic);
    }

    /// <summary>
    ///     Adds a collection of graphics to the feature layer
    /// </summary>
    /// <param name="graphics">
    ///     The graphics to add
    /// </param>
    /// <exception cref="InvalidOperationException">
    ///     If the layer is already loaded, you must use <see cref="ApplyEdits"/> to add graphics.
    /// </exception>
    public async Task Add(IReadOnlyList<Graphic> graphics)
    {
        if (JsComponentReference is not null)
        {
            await ApplyEdits(new EditingEdits { AddFeatures = graphics });

            return;
        }

        foreach (Graphic graphic in graphics)
        {
            await RegisterChildComponent(graphic);
        }
    }

    /// <summary>
    ///     Add a field to the current layer's source
    /// </summary>
    /// <param name="field">
    ///     The field to add
    /// </param>
    public Task Add(Field field)
    {
        return RegisterChildComponent(field);
    }

    /// <summary>
    ///     Remove a field from the current layer
    /// </summary>
    /// <param name="field">
    ///     The field to remove
    /// </param>
    public Task Remove(Field field)
    {
        return UnregisterChildComponent(field);
    }

    /// <summary>
    ///     Applies edits to features in a layer. New features can be created and existing features can be updated or deleted. Feature geometries and/or attributes may be modified. Only applicable to layers in a feature service and client-side features set through the FeatureLayer's source property. Attachments can also be added, updated or deleted.
    ///     If client-side features are added, removed or updated at runtime using applyEdits() then use FeatureLayer's queryFeatures() method to return updated features.
    /// </summary>
    [CodeGenerationIgnore]
    public async Task<EditsResult> ApplyEdits(EditingEdits edits,
        EditOptions? options = null,
        CancellationToken cancellationToken = default)
    {
        EditsResult? result = await ApplyEditsGenerated(edits, options, cancellationToken);

        if (Source is not null)
        {
            // update the in-memory collections:
            Source = Source
                .Except(edits.DeleteFeatures?.EditingEditsDeleteFeatureGraphicCollection ?? [])
                .Except(edits.UpdateFeatures ?? [])
                .Concat(edits.AddFeatures ?? [])
                .Concat(edits.UpdateFeatures ?? [])
                .ToList();
        }

        return result!;
    }


    /// <summary>
    /// Creates a deep clone of the javascript FeatureLayer object.
    /// </summary>
    public async Task<FeatureLayer> Clone()
    {
        return await JsComponentReference!.InvokeAsync<FeatureLayer>("clone");
    }

    /// <summary>
    ///     Fetches all the data for the layer. Calls 'refresh' on the layer.
    /// </summary>
    [CodeGenerationIgnore]
    public override async ValueTask Refresh()
    {
        if (MapRendered)
        {
            await UpdateLayer();
        }

        await base.Refresh();

        if (JsComponentReference is null) return;

        FeatureLayer newLayer = await JsComponentReference!.InvokeAsync<FeatureLayer>("refresh");
        await UpdateFromJavaScript(newLayer);
    }
}