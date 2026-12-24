
export async function buildDotNetLayerPerformanceInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerPerformanceInfoGenerated } = await import('./layerPerformanceInfo.gb');
    return await buildDotNetLayerPerformanceInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerPerformanceInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerPerformanceInfoGenerated } = await import('./layerPerformanceInfo.gb');
    return await buildJsLayerPerformanceInfoGenerated(dotNetObject, layerId, viewId);
}
