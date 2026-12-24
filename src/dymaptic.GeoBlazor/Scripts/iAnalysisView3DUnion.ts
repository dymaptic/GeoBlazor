
export async function buildDotNetIAnalysisView3DUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAnalysisView3DUnionGenerated } = await import('./iAnalysisView3DUnion.gb');
    return await buildDotNetIAnalysisView3DUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAnalysisView3DUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAnalysisView3DUnionGenerated } = await import('./iAnalysisView3DUnion.gb');
    return await buildJsIAnalysisView3DUnionGenerated(dotNetObject, layerId, viewId);
}
