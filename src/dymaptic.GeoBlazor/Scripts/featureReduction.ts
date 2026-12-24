
export async function buildDotNetFeatureReduction(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureReductionGenerated } = await import('./featureReduction.gb');
    return await buildDotNetFeatureReductionGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureReduction(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureReductionGenerated } = await import('./featureReduction.gb');
    return await buildJsFeatureReductionGenerated(dotNetObject, layerId, viewId);
}
