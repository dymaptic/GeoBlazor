import type DistanceMeasurementAnalysisView2D from '@arcgis/core/views/2d/analysis/DistanceMeasurementAnalysisView2D';
import DistanceMeasurementAnalysisView2DGenerated from './distanceMeasurementAnalysisView2D.gb';

export async function buildDotNetDistanceMeasurementAnalysisView2D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDistanceMeasurementAnalysisView2DGenerated } =
        await import('./distanceMeasurementAnalysisView2D.gb');
    return await buildDotNetDistanceMeasurementAnalysisView2DGenerated(jsObject, layerId, viewId);
}

export async function buildJsDistanceMeasurementAnalysisView2D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDistanceMeasurementAnalysisView2DGenerated } =
        await import('./distanceMeasurementAnalysisView2D.gb');
    return await buildJsDistanceMeasurementAnalysisView2DGenerated(dotNetObject, layerId, viewId);
}

export default class DistanceMeasurementAnalysisView2DWrapper extends DistanceMeasurementAnalysisView2DGenerated {

    constructor(component: DistanceMeasurementAnalysisView2D) {
        super(component);
    }

}
