// override generated code in this file
import VolumeMeasurementAnalysisGenerated from './volumeMeasurementAnalysis.gb';
import type VolumeMeasurementAnalysis from '@arcgis/core/analysis/VolumeMeasurementAnalysis';

export default class VolumeMeasurementAnalysisWrapper extends VolumeMeasurementAnalysisGenerated {

    constructor(component: VolumeMeasurementAnalysis) {
        super(component);
    }

}

export async function buildDotNetVolumeMeasurementAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVolumeMeasurementAnalysisGenerated } = await import('./volumeMeasurementAnalysis.gb');
    return await buildDotNetVolumeMeasurementAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsVolumeMeasurementAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVolumeMeasurementAnalysisGenerated } = await import('./volumeMeasurementAnalysis.gb');
    return await buildJsVolumeMeasurementAnalysisGenerated(dotNetObject, layerId, viewId);
}
