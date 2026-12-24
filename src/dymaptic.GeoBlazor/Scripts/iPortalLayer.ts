
export async function buildDotNetIPortalLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIPortalLayerGenerated } = await import('./iPortalLayer.gb');
    return await buildDotNetIPortalLayerGenerated(jsObject, layerId, viewId);

}

export async function buildJsIPortalLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIPortalLayerGenerated } = await import('./iPortalLayer.gb');
    return await buildJsIPortalLayerGenerated(dotNetObject, layerId, viewId);

}
