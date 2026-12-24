
export async function buildDotNetICIMSymbolLayer(jsObject: any): Promise<any> {
    const { buildDotNetICIMSymbolLayerGenerated } = await import('./iCIMSymbolLayer.gb');
    return await buildDotNetICIMSymbolLayerGenerated(jsObject);
}

export async function buildJsICIMSymbolLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsICIMSymbolLayerGenerated } = await import('./iCIMSymbolLayer.gb');
    return await buildJsICIMSymbolLayerGenerated(dotNetObject, layerId, viewId);
}
