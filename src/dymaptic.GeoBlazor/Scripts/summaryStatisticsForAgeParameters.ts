
export async function buildDotNetSummaryStatisticsForAgeParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSummaryStatisticsForAgeParametersGenerated } =
        await import('./summaryStatisticsForAgeParameters.gb');
    return await buildDotNetSummaryStatisticsForAgeParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsSummaryStatisticsForAgeParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSummaryStatisticsForAgeParametersGenerated } =
        await import('./summaryStatisticsForAgeParameters.gb');
    return await buildJsSummaryStatisticsForAgeParametersGenerated(dotNetObject, layerId, viewId);
}
