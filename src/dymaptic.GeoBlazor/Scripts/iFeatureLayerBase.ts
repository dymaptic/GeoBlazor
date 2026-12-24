
export async function buildDotNetIFeatureLayerBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureLayerBaseGenerated } = await import('./iFeatureLayerBase.gb');
    return await buildDotNetIFeatureLayerBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureLayerBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureLayerBaseGenerated } = await import('./iFeatureLayerBase.gb');
    return await buildJsIFeatureLayerBaseGenerated(dotNetObject, layerId, viewId);
}
