// override generated code in this file
import SliceAnalysisView3DGenerated from './sliceAnalysisView3D.gb';
import type SliceAnalysisView3D from '@arcgis/core/views/3d/analysis/SliceAnalysisView3D';

export default class SliceAnalysisView3DWrapper extends SliceAnalysisView3DGenerated {

    constructor(component: SliceAnalysisView3D) {
        super(component);
    }

}

export async function buildDotNetSliceAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSliceAnalysisView3DGenerated } = await import('./sliceAnalysisView3D.gb');
    return await buildDotNetSliceAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export async function buildJsSliceAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSliceAnalysisView3DGenerated } = await import('./sliceAnalysisView3D.gb');
    return await buildJsSliceAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}
