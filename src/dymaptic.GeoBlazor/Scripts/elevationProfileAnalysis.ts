// override generated code in this file
import ElevationProfileAnalysisGenerated from './elevationProfileAnalysis.gb';
import type ElevationProfileAnalysis from '@arcgis/core/analysis/ElevationProfileAnalysis';

export default class ElevationProfileAnalysisWrapper extends ElevationProfileAnalysisGenerated {

    constructor(component: ElevationProfileAnalysis) {
        super(component);
    }

}

export async function buildDotNetElevationProfileAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileAnalysisGenerated } = await import('./elevationProfileAnalysis.gb');
    return await buildDotNetElevationProfileAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsElevationProfileAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileAnalysisGenerated } = await import('./elevationProfileAnalysis.gb');
    return await buildJsElevationProfileAnalysisGenerated(dotNetObject, layerId, viewId);
}
