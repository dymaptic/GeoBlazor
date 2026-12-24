
export async function buildDotNetIWebSceneSliceAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIWebSceneSliceAnalysisGenerated } = await import('./iWebSceneSliceAnalysis.gb');
    return await buildDotNetIWebSceneSliceAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsIWebSceneSliceAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIWebSceneSliceAnalysisGenerated } = await import('./iWebSceneSliceAnalysis.gb');
    return await buildJsIWebSceneSliceAnalysisGenerated(dotNetObject, layerId, viewId);
}
