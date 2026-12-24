// override generated code in this file
import UtilityNetworkTraceAnalysisGenerated from './utilityNetworkTraceAnalysis.gb';
import type UtilityNetworkTraceAnalysis from '@arcgis/core/networks/UtilityNetworkTraceAnalysis';

export default class UtilityNetworkTraceAnalysisWrapper extends UtilityNetworkTraceAnalysisGenerated {

    constructor(component: UtilityNetworkTraceAnalysis) {
        super(component);
    }

}

export async function buildDotNetUtilityNetworkTraceAnalysis(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkTraceAnalysisGenerated } = await import('./utilityNetworkTraceAnalysis.gb');
    return await buildDotNetUtilityNetworkTraceAnalysisGenerated(jsObject, layerId, viewId);
}

export async function buildJsUtilityNetworkTraceAnalysis(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkTraceAnalysisGenerated } = await import('./utilityNetworkTraceAnalysis.gb');
    return await buildJsUtilityNetworkTraceAnalysisGenerated(dotNetObject, layerId, viewId);
}
