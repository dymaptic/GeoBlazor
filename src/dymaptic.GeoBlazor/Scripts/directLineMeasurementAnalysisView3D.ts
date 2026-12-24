import DirectLineMeasurementAnalysisView3DGenerated from './directLineMeasurementAnalysisView3D.gb';
import type DirectLineMeasurementAnalysisView3D from '@arcgis/core/views/3d/analysis/DirectLineMeasurementAnalysisView3D';

export async function buildJsDirectLineMeasurementAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectLineMeasurementAnalysisView3DGenerated } =
        await import('./directLineMeasurementAnalysisView3D.gb');
    return await buildJsDirectLineMeasurementAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetDirectLineMeasurementAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectLineMeasurementAnalysisView3DGenerated } =
        await import('./directLineMeasurementAnalysisView3D.gb');
    return await buildDotNetDirectLineMeasurementAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export default class DirectLineMeasurementAnalysisView3DWrapper extends DirectLineMeasurementAnalysisView3DGenerated {

    constructor(component: DirectLineMeasurementAnalysisView3D) {
        super(component);
    }

}
