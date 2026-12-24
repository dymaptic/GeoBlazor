// override generated code in this file
import DimensionAnalysisView3DGenerated from './dimensionAnalysisView3D.gb';
import type DimensionAnalysisView3D from '@arcgis/core/views/3d/analysis/DimensionAnalysisView3D';

export default class DimensionAnalysisView3DWrapper extends DimensionAnalysisView3DGenerated {

    constructor(component: DimensionAnalysisView3D) {
        super(component);
    }

}

export async function buildDotNetDimensionAnalysisView3D(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDimensionAnalysisView3DGenerated } = await import('./dimensionAnalysisView3D.gb');
    return await buildDotNetDimensionAnalysisView3DGenerated(jsObject, layerId, viewId);
}

export async function buildJsDimensionAnalysisView3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDimensionAnalysisView3DGenerated } = await import('./dimensionAnalysisView3D.gb');
    return await buildJsDimensionAnalysisView3DGenerated(dotNetObject, layerId, viewId);
}
