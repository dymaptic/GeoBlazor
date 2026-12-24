export async function buildJsFeatureEffect(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureEffectGenerated } = await import('./featureEffect.gb');
    return await buildJsFeatureEffectGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetFeatureEffect(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureEffectGenerated } = await import('./featureEffect.gb');
    return await buildDotNetFeatureEffectGenerated(jsObject, layerId, viewId);
}
