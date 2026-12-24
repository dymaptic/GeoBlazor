export async function buildJsBaseTileLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsBaseTileLayerGenerated} = await import('./baseTileLayer.gb');
    return await buildJsBaseTileLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBaseTileLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBaseTileLayerGenerated } = await import('./baseTileLayer.gb');
    return await buildDotNetBaseTileLayerGenerated(jsObject, layerId, viewId);
}
