// override generated code in this file
import ResourceHandleGenerated from './resourceHandle.gb';
import type {ResourceHandle} from '@arcgis/core/core/Handles';

export default class ResourceHandleWrapper extends ResourceHandleGenerated {

    constructor(component: ResourceHandle) {
        super(component);
    }

}

export async function buildDotNetResourceHandle(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetResourceHandleGenerated } = await import('./resourceHandle.gb');
    return await buildDotNetResourceHandleGenerated(jsObject, layerId, viewId);
}

export async function buildJsResourceHandle(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsResourceHandleGenerated } = await import('./resourceHandle.gb');
    return await buildJsResourceHandleGenerated(dotNetObject, layerId, viewId);
}
