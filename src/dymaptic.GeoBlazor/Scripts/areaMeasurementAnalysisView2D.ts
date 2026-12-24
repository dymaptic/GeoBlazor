import type AreaMeasurementAnalysisView2D from '@arcgis/core/views/2d/analysis/AreaMeasurementAnalysisView2D';
import AreaMeasurementAnalysisView2DGenerated from './areaMeasurementAnalysisView2D.gb';

export async function buildDotNetAreaMeasurementAnalysisView2D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAreaMeasurementAnalysisView2DGenerated } = await import('./areaMeasurementAnalysisView2D.gb');
    return await buildDotNetAreaMeasurementAnalysisView2DGenerated(jsObject, layerId, viewId);
}

export async function buildJsAreaMeasurementAnalysisView2D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAreaMeasurementAnalysisView2DGenerated } = await import('./areaMeasurementAnalysisView2D.gb');
    return await buildJsAreaMeasurementAnalysisView2DGenerated(dotNetObject, layerId, viewId);
}

export default class AreaMeasurementAnalysisView2DWrapper extends AreaMeasurementAnalysisView2DGenerated {

    constructor(component: AreaMeasurementAnalysisView2D) {
        super(component);
    }

}
