import { buildDotNetRequestConfigGenerated } from './requestConfig.gb';

export function buildDotNetRequestConfig(jsObject: any): any {
    return buildDotNetRequestConfigGenerated(jsObject);
}

export async function buildJsRequestConfig(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRequestConfigGenerated } = await import('./requestConfig.gb');
    return await buildJsRequestConfigGenerated(dotNetObject, layerId, viewId);
}
