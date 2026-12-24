import PortalItemGenerated from './portalItem.gb';
// override generated code in this file
import type PortalItem from '@arcgis/core/portal/PortalItem';
import { hasValue, esriConfig } from './geoBlazor';

export async function buildJsPortalItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    if (hasValue(dotNetObject.apiKey) || (hasValue(dotNetObject.excludeApiKey) && dotNetObject.excludeApiKey)) {
        esriConfig.apiKey = null;
        // this will be re-added in GeoBlazor's `AuthenticationManager` on the next MapView.
    }

    const {buildJsPortalItemGenerated} = await import('./portalItem.gb');
    return await buildJsPortalItemGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetPortalItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetPortalItemGenerated} = await import('./portalItem.gb');
    return await buildDotNetPortalItemGenerated(jsObject, layerId, viewId);
}

export default class PortalItemWrapper extends PortalItemGenerated {

    constructor(component: PortalItem) {
        super(component);
    }
    
}
