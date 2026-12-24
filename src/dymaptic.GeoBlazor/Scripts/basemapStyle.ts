import { buildDotNetBasemapStyleGenerated } from './basemapStyle.gb';

import {hasValue} from './geoBlazor';

export async function buildJsBasemapStyle(dotNetObject: any): Promise<any> {
    const jsBasemapStyle: any = {};
    
    if (hasValue(dotNetObject.apiKey)) {
        jsBasemapStyle.apiKey = dotNetObject.apiKey;
    }

    if (hasValue(dotNetObject.language)) {
        jsBasemapStyle.language = dotNetObject.language;
    }
    if (hasValue(dotNetObject.name)) {
        jsBasemapStyle.id = dotNetObject.name;
    }
    if (hasValue(dotNetObject.places)) {
        jsBasemapStyle.places = dotNetObject.places;
    }
    if (hasValue(dotNetObject.serviceUrl)) {
        jsBasemapStyle.serviceUrl = dotNetObject.serviceUrl;
    }
    if (hasValue(dotNetObject.worldview)) {
        jsBasemapStyle.worldview = dotNetObject.worldview;
    }

    return jsBasemapStyle;
}     

export function buildDotNetBasemapStyle(jsObject: any): any {
    return buildDotNetBasemapStyleGenerated(jsObject);
}
