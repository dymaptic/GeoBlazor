
export async function buildDotNetIClusteringSupportedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIClusteringSupportedLayerGenerated } = await import('./iClusteringSupportedLayer.gb');
    return await buildDotNetIClusteringSupportedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIClusteringSupportedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIClusteringSupportedLayerGenerated } = await import('./iClusteringSupportedLayer.gb');
    return await buildJsIClusteringSupportedLayerGenerated(dotNetObject, layerId, viewId);
}
