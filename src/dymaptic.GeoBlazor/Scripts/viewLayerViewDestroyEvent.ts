
export async function buildJsViewLayerViewDestroyEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewLayerViewDestroyEventGenerated } = await import('./viewLayerViewDestroyEvent.gb');
    return await buildJsViewLayerViewDestroyEventGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetViewLayerViewDestroyEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewLayerViewDestroyEventGenerated } = await import('./viewLayerViewDestroyEvent.gb');
    return await buildDotNetViewLayerViewDestroyEventGenerated(jsObject, layerId, viewId);
}
