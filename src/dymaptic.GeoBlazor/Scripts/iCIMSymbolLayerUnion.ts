
export async function buildDotNetICIMSymbolLayerUnion(jsObject: any): Promise<any> {
    const { buildDotNetICIMSymbolLayerUnionGenerated } = await import('./iCIMSymbolLayerUnion.gb');
    return await buildDotNetICIMSymbolLayerUnionGenerated(jsObject);
}

export async function buildJsICIMSymbolLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsICIMSymbolLayerUnionGenerated } = await import('./iCIMSymbolLayerUnion.gb');
    return await buildJsICIMSymbolLayerUnionGenerated(dotNetObject, layerId, viewId);
}
