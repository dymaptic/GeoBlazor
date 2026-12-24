import PortalUserGenerated from './portalUser.gb';
// override generated code in this file
import type PortalUser from '@arcgis/core/portal/PortalUser';

export async function buildJsPortalUser(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsPortalUserGenerated} = await import('./portalUser.gb');
    return await buildJsPortalUserGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetPortalUser(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetPortalUserGenerated} = await import('./portalUser.gb');
    return await buildDotNetPortalUserGenerated(jsObject, layerId, viewId);
}

export default class PortalUserWrapper extends PortalUserGenerated {

    constructor(component: PortalUser) {
        super(component);
    }
    
}
