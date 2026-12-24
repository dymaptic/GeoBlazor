import { buildDotNetAnalysisFeatureReferenceGenerated } from './analysisFeatureReference.gb';

export function buildDotNetAnalysisFeatureReference(jsObject: any): any {
    return buildDotNetAnalysisFeatureReferenceGenerated(jsObject);
}

export async function buildJsAnalysisFeatureReference(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnalysisFeatureReferenceGenerated } = await import('./analysisFeatureReference.gb');
    return await buildJsAnalysisFeatureReferenceGenerated(dotNetObject, layerId, viewId);
}
