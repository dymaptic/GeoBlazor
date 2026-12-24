import type PortalBasemapsSource from '@arcgis/core/widgets/BasemapGallery/support/PortalBasemapsSource';
import PortalBasemapsSourceGenerated from './portalBasemapsSource.gb';
import {hasValue} from './geoBlazor';

export default class PortalBasemapsSourceWrapper extends PortalBasemapsSourceGenerated {

    constructor(component: PortalBasemapsSource) {
        super(component);
    }

}

export async function buildJsPortalBasemapsSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsPortalBasemapsSourceGenerated} = await import('./portalBasemapsSource.gb');
    const jsObject = await buildJsPortalBasemapsSourceGenerated(dotNetObject, layerId, viewId);
    
    if (hasValue(dotNetObject.query)) {
        jsObject.query = dotNetObject.query;
    }

    if (hasValue(dotNetObject.queryString)) {
        jsObject.query = dotNetObject.queryString;
    } else if (hasValue(dotNetObject.queryParams)) {
        jsObject.query = dotNetObject.queryParams;
    }
    
    return jsObject;
}

export async function buildDotNetPortalBasemapsSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetPortalBasemapsSourceGenerated} = await import('./portalBasemapsSource.gb');
    return await buildDotNetPortalBasemapsSourceGenerated(jsObject, layerId, viewId);
}
