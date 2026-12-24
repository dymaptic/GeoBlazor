
export async function buildDotNetIFeatureLikeLayerViewLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureLikeLayerViewLayerGenerated } = await import('./iFeatureLikeLayerViewLayer.gb');
    return await buildDotNetIFeatureLikeLayerViewLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureLikeLayerViewLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureLikeLayerViewLayerGenerated } = await import('./iFeatureLikeLayerViewLayer.gb');
    return await buildJsIFeatureLikeLayerViewLayerGenerated(dotNetObject, layerId, viewId);
}
