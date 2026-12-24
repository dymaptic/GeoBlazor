// override generated code in this file
import DirectLineMeasurementAnalysisGenerated from './directLineMeasurementAnalysis.gb';
import type DirectLineMeasurementAnalysis from '@arcgis/core/analysis/DirectLineMeasurementAnalysis';

export default class DirectLineMeasurementAnalysisWrapper extends DirectLineMeasurementAnalysisGenerated {

    constructor(component: DirectLineMeasurementAnalysis) {
        super(component);
    }

}

export async function buildDotNetDirectLineMeasurementAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectLineMeasurementAnalysisGenerated } = await import('./directLineMeasurementAnalysis.gb');
    return await buildDotNetDirectLineMeasurementAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsDirectLineMeasurementAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectLineMeasurementAnalysisGenerated } = await import('./directLineMeasurementAnalysis.gb');
    return await buildJsDirectLineMeasurementAnalysisGenerated(dotNetObject, layerId, viewId);
}
