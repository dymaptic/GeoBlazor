
export async function buildJsViewLayerViewCreateErrorEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewLayerViewCreateErrorEventGenerated } = await import('./viewLayerViewCreateErrorEvent.gb');
    return await buildJsViewLayerViewCreateErrorEventGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetViewLayerViewCreateErrorEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewLayerViewCreateErrorEventGenerated } = await import('./viewLayerViewCreateErrorEvent.gb');
    return await buildDotNetViewLayerViewCreateErrorEventGenerated(jsObject, layerId, viewId);
}
