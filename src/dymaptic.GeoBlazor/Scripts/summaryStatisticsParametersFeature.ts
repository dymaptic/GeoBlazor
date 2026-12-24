import { buildDotNetSummaryStatisticsParametersFeatureGenerated } from './summaryStatisticsParametersFeature.gb';
import { buildJsSummaryStatisticsParametersFeatureGenerated } from './summaryStatisticsParametersFeature.gb';

export function buildDotNetSummaryStatisticsParametersFeature(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetSummaryStatisticsParametersFeatureGenerated(jsObject, layerId, viewId);
}

export function buildJsSummaryStatisticsParametersFeature(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsSummaryStatisticsParametersFeatureGenerated(dotNetObject, layerId, viewId);
}
