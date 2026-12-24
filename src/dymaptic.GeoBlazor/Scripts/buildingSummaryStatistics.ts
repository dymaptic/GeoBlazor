// override generated code in this file
import BuildingSummaryStatisticsGenerated from './buildingSummaryStatistics.gb';
import type BuildingSummaryStatistics from '@arcgis/core/layers/support/BuildingSummaryStatistics';

export default class BuildingSummaryStatisticsWrapper extends BuildingSummaryStatisticsGenerated {

    constructor(component: BuildingSummaryStatistics) {
        super(component);
    }

}

export async function buildDotNetBuildingSummaryStatistics(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingSummaryStatisticsGenerated } = await import('./buildingSummaryStatistics.gb');
    return await buildDotNetBuildingSummaryStatisticsGenerated(jsObject, layerId, viewId);
}

export async function buildJsBuildingSummaryStatistics(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingSummaryStatisticsGenerated } = await import('./buildingSummaryStatistics.gb');
    return await buildJsBuildingSummaryStatisticsGenerated(dotNetObject, layerId, viewId);
}
