
export async function buildDotNetIAnalysisView2DUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAnalysisView2DUnionGenerated } = await import('./iAnalysisView2DUnion.gb');
    return await buildDotNetIAnalysisView2DUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAnalysisView2DUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAnalysisView2DUnionGenerated } = await import('./iAnalysisView2DUnion.gb');
    return await buildJsIAnalysisView2DUnionGenerated(dotNetObject, layerId, viewId);
}
