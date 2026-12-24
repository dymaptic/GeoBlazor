import type ElevationProfileAnalysisView3D from '@arcgis/core/views/3d/analysis/ElevationProfileAnalysisView3D';
import ElevationProfileAnalysisView3DGenerated from './elevationProfileAnalysisView3D.gb';

export async function buildDotNetElevationProfileAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileAnalysisView3DGenerated } = await import('./elevationProfileAnalysisView3D.gb');
    return await buildDotNetElevationProfileAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export async function buildJsElevationProfileAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileAnalysisView3DGenerated } = await import('./elevationProfileAnalysisView3D.gb');
    return await buildJsElevationProfileAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}

export default class ElevationProfileAnalysisView3DWrapper extends ElevationProfileAnalysisView3DGenerated {

    constructor(component: ElevationProfileAnalysisView3D) {
        super(component);
    }

}
