
export async function buildDotNetIBinningSupportedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIBinningSupportedLayerGenerated } = await import('./iBinningSupportedLayer.gb');
    return await buildDotNetIBinningSupportedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIBinningSupportedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIBinningSupportedLayerGenerated } = await import('./iBinningSupportedLayer.gb');
    return await buildJsIBinningSupportedLayerGenerated(dotNetObject, layerId, viewId);
}
