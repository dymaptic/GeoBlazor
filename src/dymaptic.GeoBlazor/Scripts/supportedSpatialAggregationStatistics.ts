
export async function buildDotNetSupportedSpatialAggregationStatistics(jsObject: any): Promise<any> {
    const { buildDotNetSupportedSpatialAggregationStatisticsGenerated } =
        await import('./supportedSpatialAggregationStatistics.gb');
    return await buildDotNetSupportedSpatialAggregationStatisticsGenerated(jsObject);
}

export async function buildJsSupportedSpatialAggregationStatistics(dotNetObject: any): Promise<any> {
    const { buildJsSupportedSpatialAggregationStatisticsGenerated } =
        await import('./supportedSpatialAggregationStatistics.gb');
    return await buildJsSupportedSpatialAggregationStatisticsGenerated(dotNetObject);
}
