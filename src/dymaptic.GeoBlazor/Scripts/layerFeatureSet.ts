
export async function buildDotNetLayerFeatureSet(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerFeatureSetGenerated } = await import('./layerFeatureSet.gb');
    return await buildDotNetLayerFeatureSetGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerFeatureSet(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerFeatureSetGenerated } = await import('./layerFeatureSet.gb');
    return await buildJsLayerFeatureSetGenerated(dotNetObject, layerId, viewId);
}
