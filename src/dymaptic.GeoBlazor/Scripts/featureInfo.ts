export async function buildJsFeatureInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsFeatureInfoGenerated} = await import('./featureInfo.gb');
    return await buildJsFeatureInfoGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetFeatureInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureInfoGenerated } = await import('./featureInfo.gb');
    return await buildDotNetFeatureInfoGenerated(jsObject, layerId, viewId);
}
