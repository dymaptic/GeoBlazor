
export async function buildDotNetFeatureSetInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureSetInfoGenerated } = await import('./featureSetInfo.gb');
    return await buildDotNetFeatureSetInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureSetInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureSetInfoGenerated } = await import('./featureSetInfo.gb');
    return await buildJsFeatureSetInfoGenerated(dotNetObject, layerId, viewId);
}
