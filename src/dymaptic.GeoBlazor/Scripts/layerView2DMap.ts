
export async function buildDotNetLayerView2DMap(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerView2DMapGenerated } = await import('./layerView2DMap.gb');
    return await buildDotNetLayerView2DMapGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerView2DMap(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerView2DMapGenerated } = await import('./layerView2DMap.gb');
    return await buildJsLayerView2DMapGenerated(dotNetObject, layerId, viewId);
}
