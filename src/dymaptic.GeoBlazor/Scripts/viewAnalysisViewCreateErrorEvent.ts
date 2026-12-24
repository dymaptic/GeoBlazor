
export async function buildDotNetViewAnalysisViewCreateErrorEvent(jsObject: any): Promise<any> {
    const { buildDotNetViewAnalysisViewCreateErrorEventGenerated } = await import('./viewAnalysisViewCreateErrorEvent.gb');
    return await buildDotNetViewAnalysisViewCreateErrorEventGenerated(jsObject);
}

export async function buildJsViewAnalysisViewCreateErrorEvent(dotNetObject: any): Promise<any> {
    const { buildJsViewAnalysisViewCreateErrorEventGenerated } = await import('./viewAnalysisViewCreateErrorEvent.gb');
    return await buildJsViewAnalysisViewCreateErrorEventGenerated(dotNetObject);
}
