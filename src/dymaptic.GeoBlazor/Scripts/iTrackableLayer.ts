
export async function buildDotNetITrackableLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetITrackableLayerGenerated } = await import('./iTrackableLayer.gb');
    return await buildDotNetITrackableLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsITrackableLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsITrackableLayerGenerated } = await import('./iTrackableLayer.gb');
    return await buildJsITrackableLayerGenerated(dotNetObject, layerId, viewId);
}
