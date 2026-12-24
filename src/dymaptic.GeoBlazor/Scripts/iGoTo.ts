import { buildDotNetIGoToGenerated } from './iGoTo.gb';

export function buildDotNetIGoTo(jsObject: any): any {
    return buildDotNetIGoToGenerated(jsObject);
}

export async function buildJsIGoTo(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsIGoToGenerated } = await import('./iGoTo.gb');
    return await buildJsIGoToGenerated(dotNetObject, layerId, viewId);
}
