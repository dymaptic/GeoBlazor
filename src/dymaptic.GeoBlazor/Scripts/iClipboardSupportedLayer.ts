
export async function buildDotNetIClipboardSupportedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIClipboardSupportedLayerGenerated } = await import('./iClipboardSupportedLayer.gb');
    return await buildDotNetIClipboardSupportedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIClipboardSupportedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIClipboardSupportedLayerGenerated } = await import('./iClipboardSupportedLayer.gb');
    return await buildJsIClipboardSupportedLayerGenerated(dotNetObject, layerId, viewId);
}
