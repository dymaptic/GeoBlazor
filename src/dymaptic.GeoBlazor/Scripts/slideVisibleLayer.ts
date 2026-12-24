// override generated code in this file
export async function buildDotNetSlideVisibleLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSlideVisibleLayerGenerated } = await import('./slideVisibleLayer.gb');
    return await buildDotNetSlideVisibleLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsSlideVisibleLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSlideVisibleLayerGenerated } = await import('./slideVisibleLayer.gb');
    return await buildJsSlideVisibleLayerGenerated(dotNetObject, layerId, viewId);
}
