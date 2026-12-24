import { buildDotNetLineOfSightAnalysisObserverPropertiesGenerated } from './lineOfSightAnalysisObserverProperties.gb';

export function buildDotNetLineOfSightAnalysisObserverProperties(jsObject: any): any {
    return buildDotNetLineOfSightAnalysisObserverPropertiesGenerated(jsObject);
}

export async function buildJsLineOfSightAnalysisObserverProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisObserverPropertiesGenerated } =
        await import('./lineOfSightAnalysisObserverProperties.gb');
    return await buildJsLineOfSightAnalysisObserverPropertiesGenerated(dotNetObject, layerId, viewId);
}
