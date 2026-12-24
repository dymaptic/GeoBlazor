
export async function buildDotNetLayerView3DMap(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerView3DMapGenerated } = await import('./layerView3DMap.gb');
    return await buildDotNetLayerView3DMapGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerView3DMap(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerView3DMapGenerated } = await import('./layerView3DMap.gb');
    return await buildJsLayerView3DMapGenerated(dotNetObject, layerId, viewId);
}
