import { buildDotNetLineOfSightAnalysisTargetPropertiesGenerated } from './lineOfSightAnalysisTargetProperties.gb';

export function buildDotNetLineOfSightAnalysisTargetProperties(jsObject: any): any {
    return buildDotNetLineOfSightAnalysisTargetPropertiesGenerated(jsObject);
}

export async function buildJsLineOfSightAnalysisTargetProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisTargetPropertiesGenerated } =
        await import('./lineOfSightAnalysisTargetProperties.gb');
    return await buildJsLineOfSightAnalysisTargetPropertiesGenerated(dotNetObject, layerId, viewId);
}
