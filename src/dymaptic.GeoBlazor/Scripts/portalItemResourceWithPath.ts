// override generated code in this file
import PortalItemResourceWithPathGenerated from './portalItemResourceWithPath.gb';
import type {PortalItemResourceWithPath} from '@arcgis/core/portal/types';

export default class PortalItemResourceWithPathWrapper extends PortalItemResourceWithPathGenerated {

    constructor(component: PortalItemResourceWithPath) {
        super(component);
    }

}

export async function buildDotNetPortalItemResourceWithPath(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPortalItemResourceWithPathGenerated } = await import('./portalItemResourceWithPath.gb');
    return await buildDotNetPortalItemResourceWithPathGenerated(jsObject, layerId, viewId);
}

export async function buildJsPortalItemResourceWithPath(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalItemResourceWithPathGenerated } = await import('./portalItemResourceWithPath.gb');
    return await buildJsPortalItemResourceWithPathGenerated(dotNetObject, layerId, viewId);
}
