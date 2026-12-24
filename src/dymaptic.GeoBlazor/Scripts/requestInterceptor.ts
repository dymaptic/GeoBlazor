import { buildDotNetRequestInterceptorGenerated } from './requestInterceptor.gb';

export function buildDotNetRequestInterceptor(jsObject: any): any {
    return buildDotNetRequestInterceptorGenerated(jsObject);
}

export async function buildJsRequestInterceptor(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRequestInterceptorGenerated } = await import('./requestInterceptor.gb');
    return await buildJsRequestInterceptorGenerated(dotNetObject, layerId, viewId);
}
