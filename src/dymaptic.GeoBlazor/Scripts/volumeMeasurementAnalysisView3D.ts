import type VolumeMeasurementAnalysisView3D from '@arcgis/core/views/3d/analysis/VolumeMeasurementAnalysisView3D';
import VolumeMeasurementAnalysisView3DGenerated from './volumeMeasurementAnalysisView3D.gb';

export async function buildDotNetVolumeMeasurementAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVolumeMeasurementAnalysisView3DGenerated } =
        await import('./volumeMeasurementAnalysisView3D.gb');
    return await buildDotNetVolumeMeasurementAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export async function buildJsVolumeMeasurementAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVolumeMeasurementAnalysisView3DGenerated } = await import('./volumeMeasurementAnalysisView3D.gb');
    return await buildJsVolumeMeasurementAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}

export default class VolumeMeasurementAnalysisView3DWrapper extends VolumeMeasurementAnalysisView3DGenerated {

    constructor(component: VolumeMeasurementAnalysisView3D) {
        super(component);
    }

}
