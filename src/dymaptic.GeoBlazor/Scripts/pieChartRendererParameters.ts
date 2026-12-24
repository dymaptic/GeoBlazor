
export async function buildDotNetPieChartRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPieChartRendererParametersGenerated } = await import('./pieChartRendererParameters.gb');
    return await buildDotNetPieChartRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsPieChartRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPieChartRendererParametersGenerated } = await import('./pieChartRendererParameters.gb');
    return await buildJsPieChartRendererParametersGenerated(dotNetObject, layerId, viewId);
}
