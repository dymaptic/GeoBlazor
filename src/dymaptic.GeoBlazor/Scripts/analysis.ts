export async function buildJsAnalysis(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsAnalysisGenerated } = await import('./analysis.gb');
    return await buildJsAnalysisGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetAnalysis(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetAnalysisGenerated } = await import('./analysis.gb');
    return await buildDotNetAnalysisGenerated(jsObject, layerId, viewId);
}
