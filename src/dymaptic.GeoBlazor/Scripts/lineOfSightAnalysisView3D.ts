import LineOfSightAnalysisView3DGenerated from './lineOfSightAnalysisView3D.gb';
import type LineOfSightAnalysisView3D from '@arcgis/core/views/3d/analysis/LineOfSightAnalysisView3D';

export async function buildJsLineOfSightAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisView3DGenerated } = await import('./lineOfSightAnalysisView3D.gb');
    return await buildJsLineOfSightAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetLineOfSightAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLineOfSightAnalysisView3DGenerated } = await import('./lineOfSightAnalysisView3D.gb');
    return await buildDotNetLineOfSightAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export default class LineOfSightAnalysisView3DWrapper extends LineOfSightAnalysisView3DGenerated {

    constructor(component: LineOfSightAnalysisView3D) {
        super(component);
    }

}
