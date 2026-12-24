export async function buildDotNetITileLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetITileLayerGenerated } = await import('./iTileLayer.gb');
    return await buildDotNetITileLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsITileLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsITileLayerGenerated } = await import('./iTileLayer.gb');
    return await buildJsITileLayerGenerated(dotNetObject, layerId, viewId);
}
