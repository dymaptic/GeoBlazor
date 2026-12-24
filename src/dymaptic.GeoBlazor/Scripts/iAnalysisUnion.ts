
export async function buildDotNetIAnalysisUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAnalysisUnionGenerated } = await import('./iAnalysisUnion.gb');
    return await buildDotNetIAnalysisUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAnalysisUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAnalysisUnionGenerated } = await import('./iAnalysisUnion.gb');
    return await buildJsIAnalysisUnionGenerated(dotNetObject, layerId, viewId);
}
