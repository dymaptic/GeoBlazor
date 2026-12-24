// override generated code in this file
import SliceAnalysisGenerated from './sliceAnalysis.gb';
import type SliceAnalysis from '@arcgis/core/analysis/SliceAnalysis';

export default class SliceAnalysisWrapper extends SliceAnalysisGenerated {

    constructor(component: SliceAnalysis) {
        super(component);
    }

}

export async function buildDotNetSliceAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSliceAnalysisGenerated } = await import('./sliceAnalysis.gb');
    return await buildDotNetSliceAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsSliceAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSliceAnalysisGenerated } = await import('./sliceAnalysis.gb');
    return await buildJsSliceAnalysisGenerated(dotNetObject, layerId, viewId);
}
