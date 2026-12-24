export async function buildDotNetAnalysisViewCreateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnalysisViewCreateEventGenerated } = await import('./analysisViewCreateEvent.gb');
    return await buildDotNetAnalysisViewCreateEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnalysisViewCreateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnalysisViewCreateEventGenerated } = await import('./analysisViewCreateEvent.gb');
    return await buildJsAnalysisViewCreateEventGenerated(dotNetObject, layerId, viewId);
}
