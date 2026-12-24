
export async function buildDotNetHeatmapRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetHeatmapRendererParametersGenerated } = await import('./heatmapRendererParameters.gb');
    return await buildDotNetHeatmapRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsHeatmapRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHeatmapRendererParametersGenerated } = await import('./heatmapRendererParameters.gb');
    return await buildJsHeatmapRendererParametersGenerated(dotNetObject, layerId, viewId);
}
