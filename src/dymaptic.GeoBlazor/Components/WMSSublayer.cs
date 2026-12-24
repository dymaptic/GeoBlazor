namespace dymaptic.GeoBlazor.Components;

public partial class WMSSublayer
{
    // Add custom code to this file to override generated code

    private const string WMSSublayerDeclaredClass = "esri.layers.support.WMSSublayer";

    /// <summary>
    ///     Asynchronously retrieve the parent sublayer of this sublayer, or <c>null</c> when this sublayer sits at the
    ///     top of the layer's tree.
    /// </summary>
    /// <remarks>
    ///     ArcGIS declares <c>parent</c> as <c>WMSSublayer | WMSLayer</c>: at the top of the tree it answers with the
    ///     layer the sublayer belongs to, which the inherited <see cref="MapComponent.GetLayer" /> already returns.
    ///     This member answers only the sublayer half, which is why it reads the parent's <c>declaredClass</c> before
    ///     deserializing: asking for a <see cref="WMSSublayer" /> when the value is a <see cref="WMSLayer" /> yields
    ///     an empty sublayer rather than a failure. The generator cannot emit this member either:
    ///     <c>CustomGenerationRules.json</c> skips every <c>parent</c> member, and a generated <c>Parent</c> would
    ///     collide with the hand-written cascading parameter of the same name.
    /// </remarks>
    public async Task<WMSSublayer?> GetParent()
    {
        if (CoreJsModule is null)
        {
            return null;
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
            return null;
        }

        IJSObjectReference? parentReference;

        try
        {
            parentReference = (await CoreJsModule.InvokeAsync<JsObjectRefWrapper?>("getObjectRefForProperty",
                CancellationTokenSource.Token, JsComponentReference, "parent"))?.Value;
        }
        catch (JSException)
        {
            // a sublayer that has not been added to a layer yet has no parent to read
            return null;
        }

        if (parentReference is null)
        {
            return null;
        }

        string? declaredClass = await CoreJsModule.InvokeAsync<string?>("getProperty",
            CancellationTokenSource.Token, parentReference, "declaredClass");

        if (declaredClass != WMSSublayerDeclaredClass)
        {
            return null;
        }

        WMSSublayer? parent = await JsComponentReference.InvokeJsMethod<WMSSublayer?>(
            GeoBlazorSerialization.GET_PROPERTY, nameof(WMSSublayer), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token, "parent");

        if (parent is not null)
        {
            parent.UpdateGeoBlazorReferences(CoreJsModule, View, this, Layer);
        }

        return parent;
    }
}