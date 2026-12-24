
export async function buildDotNetAttributeBinsFeatureSet(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttributeBinsFeatureSetGenerated } = await import('./attributeBinsFeatureSet.gb');
    return await buildDotNetAttributeBinsFeatureSetGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttributeBinsFeatureSet(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttributeBinsFeatureSetGenerated } = await import('./attributeBinsFeatureSet.gb');
    return await buildJsAttributeBinsFeatureSetGenerated(dotNetObject, layerId, viewId);
}
