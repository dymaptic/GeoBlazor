import { buildDotNetLineOfSightAnalysisResultPropertiesGenerated } from './lineOfSightAnalysisResultProperties.gb';

export function buildDotNetLineOfSightAnalysisResultProperties(jsObject: any): any {
    return buildDotNetLineOfSightAnalysisResultPropertiesGenerated(jsObject);
}

export async function buildJsLineOfSightAnalysisResultProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisResultPropertiesGenerated } =
        await import('./lineOfSightAnalysisResultProperties.gb');
    return await buildJsLineOfSightAnalysisResultPropertiesGenerated(dotNetObject, layerId, viewId);
}
