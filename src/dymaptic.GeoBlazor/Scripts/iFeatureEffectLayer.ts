
export async function buildDotNetIFeatureEffectLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureEffectLayerGenerated } = await import('./iFeatureEffectLayer.gb');
    return await buildDotNetIFeatureEffectLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureEffectLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureEffectLayerGenerated } = await import('./iFeatureEffectLayer.gb');
    return await buildJsIFeatureEffectLayerGenerated(dotNetObject, layerId, viewId);
}
