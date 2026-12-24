
export async function buildDotNetViewAnalysisViewDestroyEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewAnalysisViewDestroyEventGenerated } = await import('./viewAnalysisViewDestroyEvent.gb');
    return await buildDotNetViewAnalysisViewDestroyEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsViewAnalysisViewDestroyEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewAnalysisViewDestroyEventGenerated } = await import('./viewAnalysisViewDestroyEvent.gb');
    return await buildJsViewAnalysisViewDestroyEventGenerated(dotNetObject, layerId, viewId);
}
