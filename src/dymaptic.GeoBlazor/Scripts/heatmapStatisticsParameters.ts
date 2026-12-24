
export async function buildDotNetHeatmapStatisticsParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetHeatmapStatisticsParametersGenerated } = await import('./heatmapStatisticsParameters.gb');
    return await buildDotNetHeatmapStatisticsParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsHeatmapStatisticsParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHeatmapStatisticsParametersGenerated } = await import('./heatmapStatisticsParameters.gb');
    return await buildJsHeatmapStatisticsParametersGenerated(dotNetObject, layerId, viewId);
}
