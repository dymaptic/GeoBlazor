
export async function buildDotNetIFeatureSnappingSupportedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureSnappingSupportedLayerGenerated } = await import('./iFeatureSnappingSupportedLayer.gb');
    return await buildDotNetIFeatureSnappingSupportedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureSnappingSupportedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureSnappingSupportedLayerGenerated } = await import('./iFeatureSnappingSupportedLayer.gb');
    return await buildJsIFeatureSnappingSupportedLayerGenerated(dotNetObject, layerId, viewId);
}
