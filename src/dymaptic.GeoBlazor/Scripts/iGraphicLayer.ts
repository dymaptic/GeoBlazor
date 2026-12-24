
export async function buildDotNetIGraphicLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIGraphicLayerGenerated } = await import('./iGraphicLayer.gb');
    return await buildDotNetIGraphicLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIGraphicLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIGraphicLayerGenerated } = await import('./iGraphicLayer.gb');
    return await buildJsIGraphicLayerGenerated(dotNetObject, layerId, viewId);
}
