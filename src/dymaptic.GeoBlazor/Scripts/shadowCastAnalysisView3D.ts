import type ShadowCastAnalysisView3D from '@arcgis/core/views/3d/analysis/ShadowCastAnalysisView3D';
import ShadowCastAnalysisView3DGenerated from './shadowCastAnalysisView3D.gb';
export async function buildDotNetShadowCastAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetShadowCastAnalysisView3DGenerated } = await import('./shadowCastAnalysisView3D.gb');
    return await buildDotNetShadowCastAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export async function buildJsShadowCastAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsShadowCastAnalysisView3DGenerated } = await import('./shadowCastAnalysisView3D.gb');
    return await buildJsShadowCastAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}

export default class ShadowCastAnalysisView3DWrapper extends ShadowCastAnalysisView3DGenerated {

    constructor(component: ShadowCastAnalysisView3D) {
        super(component);
    }

}
