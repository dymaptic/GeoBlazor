export async function buildDotNetAnalysisViewDestroyEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnalysisViewDestroyEventGenerated } = await import('./analysisViewDestroyEvent.gb');
    return await buildDotNetAnalysisViewDestroyEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnalysisViewDestroyEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnalysisViewDestroyEventGenerated } = await import('./analysisViewDestroyEvent.gb');
    return await buildJsAnalysisViewDestroyEventGenerated(dotNetObject, layerId, viewId);
}
