// override generated code in this file
import RequestOptionsGenerated from './requestOptions.gb';
import type {RequestOptions} from '@arcgis/core/request/types';

export default class RequestOptionsWrapper extends RequestOptionsGenerated {

    constructor(component: RequestOptions) {
        super(component);
    }
    
}

export async function buildJsRequestOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRequestOptionsGenerated } = await import('./requestOptions.gb');
    return await buildJsRequestOptionsGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetRequestOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRequestOptionsGenerated } = await import('./requestOptions.gb');
    return await buildDotNetRequestOptionsGenerated(jsObject, layerId, viewId);
}
