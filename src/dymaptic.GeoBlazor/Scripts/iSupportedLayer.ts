
export async function buildDotNetISupportedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISupportedLayerGenerated } = await import('./iSupportedLayer.gb');
    return await buildDotNetISupportedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsISupportedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISupportedLayerGenerated } = await import('./iSupportedLayer.gb');
    return await buildJsISupportedLayerGenerated(dotNetObject, layerId, viewId);
}
