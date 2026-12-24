import type LineOfSightAnalysis from '@arcgis/core/analysis/LineOfSightAnalysis';
import LineOfSightAnalysisGenerated from './lineOfSightAnalysis.gb';
export async function buildJsLineOfSightAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisGenerated } = await import('./lineOfSightAnalysis.gb');
    return await buildJsLineOfSightAnalysisGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLineOfSightAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLineOfSightAnalysisGenerated } = await import('./lineOfSightAnalysis.gb');
    return await buildDotNetLineOfSightAnalysisGenerated(jsObject, layerId, viewId);
}

export default class LineOfSightAnalysisWrapper extends LineOfSightAnalysisGenerated {

    constructor(component: LineOfSightAnalysis) {
        super(component);
    }

}
