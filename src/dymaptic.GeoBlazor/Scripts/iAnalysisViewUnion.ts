export async function buildJsIAnalysisViewUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAnalysisViewUnionGenerated } = await import('./iAnalysisViewUnion.gb');
    return await buildJsIAnalysisViewUnionGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetIAnalysisViewUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAnalysisViewUnionGenerated } = await import('./iAnalysisViewUnion.gb');
    return await buildDotNetIAnalysisViewUnionGenerated(jsObject, layerId, viewId);
}
