import type ElevationProfileAnalysisView2D from '@arcgis/core/views/2d/analysis/ElevationProfileAnalysisView2D';
import ElevationProfileAnalysisView2DGenerated from './elevationProfileAnalysisView2D.gb';

export async function buildDotNetElevationProfileAnalysisView2D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileAnalysisView2DGenerated } = await import('./elevationProfileAnalysisView2D.gb');
    return await buildDotNetElevationProfileAnalysisView2DGenerated(jsObject, layerId, viewId);
}

export async function buildJsElevationProfileAnalysisView2D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileAnalysisView2DGenerated } = await import('./elevationProfileAnalysisView2D.gb');
    return await buildJsElevationProfileAnalysisView2DGenerated(dotNetObject, layerId, viewId);
}

export default class ElevationProfileAnalysisView2DWrapper extends ElevationProfileAnalysisView2DGenerated {

    constructor(component: ElevationProfileAnalysisView2D) {
        super(component);
    }

}
