
export async function buildDotNetIAnalysisSliceableLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAnalysisSliceableLayerGenerated } = await import('./iAnalysisSliceableLayer.gb');
    return await buildDotNetIAnalysisSliceableLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAnalysisSliceableLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAnalysisSliceableLayerGenerated } = await import('./iAnalysisSliceableLayer.gb');
    return await buildJsIAnalysisSliceableLayerGenerated(dotNetObject, layerId, viewId);
}
