
export async function buildJsPieChartRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPieChartRendererResultGenerated } = await import('./pieChartRendererResult.gb');
    return await buildJsPieChartRendererResultGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetPieChartRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPieChartRendererResultGenerated } = await import('./pieChartRendererResult.gb');
    return await buildDotNetPieChartRendererResultGenerated(jsObject, layerId, viewId);
}
