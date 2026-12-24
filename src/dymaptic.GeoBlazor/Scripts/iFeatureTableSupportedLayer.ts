
export async function buildDotNetIFeatureTableSupportedLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureTableSupportedLayerGenerated } = await import('./iFeatureTableSupportedLayer.gb');
    return await buildDotNetIFeatureTableSupportedLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureTableSupportedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureTableSupportedLayerGenerated } = await import('./iFeatureTableSupportedLayer.gb');
    return await buildJsIFeatureTableSupportedLayerGenerated(dotNetObject, layerId, viewId);
}
