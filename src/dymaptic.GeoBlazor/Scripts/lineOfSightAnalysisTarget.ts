import { buildDotNetLineOfSightAnalysisTargetGenerated } from './lineOfSightAnalysisTarget.gb';

export function buildDotNetLineOfSightAnalysisTarget(jsObject: any): any {
    return buildDotNetLineOfSightAnalysisTargetGenerated(jsObject);
}

export async function buildJsLineOfSightAnalysisTarget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightAnalysisTargetGenerated } = await import('./lineOfSightAnalysisTarget.gb');
    return await buildJsLineOfSightAnalysisTargetGenerated(dotNetObject, layerId, viewId);
}
