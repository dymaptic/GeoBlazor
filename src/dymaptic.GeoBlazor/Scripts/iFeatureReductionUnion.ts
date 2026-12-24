
export async function buildDotNetIFeatureReductionUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureReductionUnionGenerated } = await import('./iFeatureReductionUnion.gb');
    return await buildDotNetIFeatureReductionUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureReductionUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureReductionUnionGenerated } = await import('./iFeatureReductionUnion.gb');
    return await buildJsIFeatureReductionUnionGenerated(dotNetObject, layerId, viewId);
}
