// override generated code in this file
import AreaMeasurementAnalysisGenerated from './areaMeasurementAnalysis.gb';
import type AreaMeasurementAnalysis from '@arcgis/core/analysis/AreaMeasurementAnalysis';

export default class AreaMeasurementAnalysisWrapper extends AreaMeasurementAnalysisGenerated {

    constructor(component: AreaMeasurementAnalysis) {
        super(component);
    }

}

export async function buildDotNetAreaMeasurementAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAreaMeasurementAnalysisGenerated } = await import('./areaMeasurementAnalysis.gb');
    return await buildDotNetAreaMeasurementAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsAreaMeasurementAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAreaMeasurementAnalysisGenerated } = await import('./areaMeasurementAnalysis.gb');
    return await buildJsAreaMeasurementAnalysisGenerated(dotNetObject, layerId, viewId);
}
