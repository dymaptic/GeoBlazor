
export async function buildDotNetLayerViewCreateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerViewCreateEventGenerated } = await import('./layerViewCreateEvent.gb');
    return await buildDotNetLayerViewCreateEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerViewCreateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerViewCreateEventGenerated } = await import('./layerViewCreateEvent.gb');
    return await buildJsLayerViewCreateEventGenerated(dotNetObject, layerId, viewId);
}
