import AreaMeasurementAnalysisView3DGenerated from './areaMeasurementAnalysisView3D.gb';
import type AreaMeasurementAnalysisView3D from '@arcgis/core/views/3d/analysis/AreaMeasurementAnalysisView3D';
export async function buildJsAreaMeasurementAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAreaMeasurementAnalysisView3DGenerated } = await import('./areaMeasurementAnalysisView3D.gb');
    return await buildJsAreaMeasurementAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetAreaMeasurementAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAreaMeasurementAnalysisView3DGenerated } = await import('./areaMeasurementAnalysisView3D.gb');
    return await buildDotNetAreaMeasurementAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export default class AreaMeasurementAnalysisView3DWrapper extends AreaMeasurementAnalysisView3DGenerated {

    constructor(component: AreaMeasurementAnalysisView3D) {
        super(component);
    }

}
