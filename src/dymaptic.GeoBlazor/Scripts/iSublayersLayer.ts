export async function buildDotNetISublayersLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISublayersLayerGenerated } = await import('./iSublayersLayer.gb');
    return await buildDotNetISublayersLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsISublayersLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISublayersLayerGenerated } = await import('./iSublayersLayer.gb');
    return await buildJsISublayersLayerGenerated(dotNetObject, layerId, viewId);
}
