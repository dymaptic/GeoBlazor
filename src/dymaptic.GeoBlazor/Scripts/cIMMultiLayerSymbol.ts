
export async function buildDotNetCIMMultiLayerSymbol(jsObject: any): Promise<any> {
    const { buildDotNetCIMMultiLayerSymbolGenerated } = await import('./cIMMultiLayerSymbol.gb');
    return await buildDotNetCIMMultiLayerSymbolGenerated(jsObject);
}

export async function buildJsCIMMultiLayerSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMMultiLayerSymbolGenerated } = await import('./cIMMultiLayerSymbol.gb');
    return await buildJsCIMMultiLayerSymbolGenerated(dotNetObject, layerId, viewId);
}
