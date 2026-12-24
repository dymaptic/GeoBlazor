
export async function buildDotNetSummaryStatisticsParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSummaryStatisticsParametersGenerated } = await import('./summaryStatisticsParameters.gb');
    return await buildDotNetSummaryStatisticsParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsSummaryStatisticsParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSummaryStatisticsParametersGenerated } = await import('./summaryStatisticsParameters.gb');
    return await buildJsSummaryStatisticsParametersGenerated(dotNetObject, layerId, viewId);
}
