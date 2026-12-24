// override generated code in this file
import DimensionAnalysisGenerated from './dimensionAnalysis.gb';
import type DimensionAnalysis from '@arcgis/core/analysis/DimensionAnalysis';

export default class DimensionAnalysisWrapper extends DimensionAnalysisGenerated {

    constructor(component: DimensionAnalysis) {
        super(component);
    }

}

export async function buildDotNetDimensionAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDimensionAnalysisGenerated } = await import('./dimensionAnalysis.gb');
    return await buildDotNetDimensionAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsDimensionAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDimensionAnalysisGenerated } = await import('./dimensionAnalysis.gb');
    return await buildJsDimensionAnalysisGenerated(dotNetObject, layerId, viewId);
}
