import { buildDotNetProjectOptionsGenerated } from './projectOptions.gb';

export function buildDotNetProjectOptions(jsObject: any): any {
    return buildDotNetProjectOptionsGenerated(jsObject);
}

export async function buildJsProjectOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsProjectOptionsGenerated } = await import('./projectOptions.gb');
    return await buildJsProjectOptionsGenerated(dotNetObject, layerId, viewId);
}
