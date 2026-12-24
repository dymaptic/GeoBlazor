// override generated code in this file
import DistanceMeasurementAnalysisGenerated from './distanceMeasurementAnalysis.gb';
import type DistanceMeasurementAnalysis from '@arcgis/core/analysis/DistanceMeasurementAnalysis';

export default class DistanceMeasurementAnalysisWrapper extends DistanceMeasurementAnalysisGenerated {

    constructor(component: DistanceMeasurementAnalysis) {
        super(component);
    }

}

export async function buildDotNetDistanceMeasurementAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDistanceMeasurementAnalysisGenerated } = await import('./distanceMeasurementAnalysis.gb');
    return await buildDotNetDistanceMeasurementAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsDistanceMeasurementAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDistanceMeasurementAnalysisGenerated } = await import('./distanceMeasurementAnalysis.gb');
    return await buildJsDistanceMeasurementAnalysisGenerated(dotNetObject, layerId, viewId);
}
