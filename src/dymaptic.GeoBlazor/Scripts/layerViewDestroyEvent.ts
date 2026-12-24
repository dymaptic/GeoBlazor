
export async function buildDotNetLayerViewDestroyEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerViewDestroyEventGenerated } = await import('./layerViewDestroyEvent.gb');
    return await buildDotNetLayerViewDestroyEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerViewDestroyEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerViewDestroyEventGenerated } = await import('./layerViewDestroyEvent.gb');
    return await buildJsLayerViewDestroyEventGenerated(dotNetObject, layerId, viewId);
}
