
export async function buildDotNetAnalysisView3DMap(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnalysisView3DMapGenerated } = await import('./analysisView3DMap.gb');
    return await buildDotNetAnalysisView3DMapGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnalysisView3DMap(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnalysisView3DMapGenerated } = await import('./analysisView3DMap.gb');
    return await buildJsAnalysisView3DMapGenerated(dotNetObject, layerId, viewId);
}
