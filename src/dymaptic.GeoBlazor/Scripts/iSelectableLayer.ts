
export async function buildDotNetISelectableLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISelectableLayerGenerated } = await import('./iSelectableLayer.gb');
    return await buildDotNetISelectableLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsISelectableLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISelectableLayerGenerated } = await import('./iSelectableLayer.gb');
    return await buildJsISelectableLayerGenerated(dotNetObject, layerId, viewId);
}
