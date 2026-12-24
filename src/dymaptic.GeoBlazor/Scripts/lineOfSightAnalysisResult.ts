import { buildDotNetLineOfSightAnalysisResultGenerated } from './lineOfSightAnalysisResult.gb';
export async function buildJsLineOfSightAnalysisResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisResultGenerated } = await import('./lineOfSightAnalysisResult.gb');
    return await buildJsLineOfSightAnalysisResultGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetLineOfSightAnalysisResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetLineOfSightAnalysisResultGenerated(jsObject, layerId, viewId);
}
