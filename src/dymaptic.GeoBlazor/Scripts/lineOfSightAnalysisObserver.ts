import { buildDotNetLineOfSightAnalysisObserverGenerated } from './lineOfSightAnalysisObserver.gb';
export async function buildJsLineOfSightAnalysisObserver(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisObserverGenerated } = await import('./lineOfSightAnalysisObserver.gb');
    return await buildJsLineOfSightAnalysisObserverGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetLineOfSightAnalysisObserver(jsObject: any): any {
    return buildDotNetLineOfSightAnalysisObserverGenerated(jsObject);
}
