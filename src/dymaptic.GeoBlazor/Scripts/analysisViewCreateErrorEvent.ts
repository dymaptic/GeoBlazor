export async function buildDotNetAnalysisViewCreateErrorEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnalysisViewCreateErrorEventGenerated } = await import('./analysisViewCreateErrorEvent.gb');
    return await buildDotNetAnalysisViewCreateErrorEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnalysisViewCreateErrorEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnalysisViewCreateErrorEventGenerated } = await import('./analysisViewCreateErrorEvent.gb');
    return await buildJsAnalysisViewCreateErrorEventGenerated(dotNetObject, layerId, viewId);
}
