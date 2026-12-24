
export async function buildDotNetIPopupSupportedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIPopupSupportedLayerGenerated } = await import('./iPopupSupportedLayer.gb');
    return await buildDotNetIPopupSupportedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIPopupSupportedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIPopupSupportedLayerGenerated } = await import('./iPopupSupportedLayer.gb');
    return await buildJsIPopupSupportedLayerGenerated(dotNetObject, layerId, viewId);
}
