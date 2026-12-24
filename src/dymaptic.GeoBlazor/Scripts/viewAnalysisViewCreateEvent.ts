
export async function buildDotNetViewAnalysisViewCreateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewAnalysisViewCreateEventGenerated } = await import('./viewAnalysisViewCreateEvent.gb');
    return await buildDotNetViewAnalysisViewCreateEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsViewAnalysisViewCreateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewAnalysisViewCreateEventGenerated } = await import('./viewAnalysisViewCreateEvent.gb');
    return await buildJsViewAnalysisViewCreateEventGenerated(dotNetObject, layerId, viewId);
}
