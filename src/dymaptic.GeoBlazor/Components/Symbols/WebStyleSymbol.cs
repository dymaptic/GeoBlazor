using System.Text.Json;

namespace dymaptic.GeoBlazor.Components.Symbols;

[ProtobufSerializable]
public partial class WebStyleSymbol
{
    // Add custom code to this file to override generated code

    #region Public Methods

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.symbols.webstylesymbol#webstylesymbol.fetchsymbol-method">GeoBlazor Docs</a>
    ///     Resolves and returns the symbol instance the WebStyleSymbol refers to.
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-symbols-WebStyleSymbol.html#fetchSymbol">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    /// <param name="options">
    ///     An object with the following properties. Required, so that a call with no arguments keeps binding to
    ///     the generated <c>FetchSymbol(acceptedFormats)</c> overload instead of becoming ambiguous.
    /// </param>
    /// <param name="cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    [ArcGISMethod]
    [CodeGenerationIgnore]
    public async Task<Symbol?> FetchSymbol(WebStyleSymbolFetchSymbolOptions options,
        CancellationToken cancellationToken = default)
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

        IJSObjectReference abortSignal = await AbortManager!.CreateAbortSignal(cancellationToken);
        JsonElement? raw;

        try
        {
            raw = await CoreJsModule.InvokeAsync<JsonElement?>(
                "fetchSymbolFromWebStyleSymbol",
                CancellationTokenSource.Token, Id,
                new { acceptedFormats = options.AcceptedFormats, signal = abortSignal });
        }
        finally
        {
            await AbortManager.DisposeAbortController(cancellationToken);
        }

        Symbol? result = DeserializeFetchedSymbol(raw);
        result?.UpdateGeoBlazorReferences(CoreJsModule, View, this, Layer);

        return result;
    }

    /// <summary>
    ///     Reads the symbol <c>fetchSymbol</c> resolved to. Core's <c>SymbolJsonConverter</c> has no case for the
    ///     <c>cim</c> symbol type, so it returns null for the very result this method exists to return; a CIM
    ///     payload is therefore read as a <see cref="CIMSymbol" /> here and everything else goes through the
    ///     converter as before.
    /// </summary>
    internal static Symbol? DeserializeFetchedSymbol(JsonElement? raw)
    {
        if (raw is not { ValueKind: JsonValueKind.Object } json)
        {
            return null;
        }

        string text = json.GetRawText();

        return json.TryGetProperty("type", out JsonElement type) && type is { ValueKind: JsonValueKind.String }
            && type.GetString() == "cim"
            ? JsonSerializer.Deserialize<CIMSymbol>(text, GeoBlazorSerialization.JsonSerializerOptions)
            : JsonSerializer.Deserialize<Symbol>(text, GeoBlazorSerialization.JsonSerializerOptions);
    }

    #endregion

    /// <inheritdoc />
    public override SymbolSerializationRecord ToProtobuf()
    {
        return new SymbolSerializationRecord(Id.ToString(), Type.ToWireValue(), Color?.ToProtobuf())
        {
            Name = Name,
            PortalUrl = Portal?.Url,
            StyleName = StyleName,
            StyleUrl = StyleUrl
        };
    }
}