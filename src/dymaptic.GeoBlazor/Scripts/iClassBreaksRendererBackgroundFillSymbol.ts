
export async function buildDotNetIClassBreaksRendererBackgroundFillSymbol(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIClassBreaksRendererBackgroundFillSymbolGenerated } =
        await import('./iClassBreaksRendererBackgroundFillSymbol.gb');
    return await buildDotNetIClassBreaksRendererBackgroundFillSymbolGenerated(jsObject, layerId, viewId);
}

export async function buildJsIClassBreaksRendererBackgroundFillSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIClassBreaksRendererBackgroundFillSymbolGenerated } =
        await import('./iClassBreaksRendererBackgroundFillSymbol.gb');
    return await buildJsIClassBreaksRendererBackgroundFillSymbolGenerated(dotNetObject, layerId, viewId);
}
