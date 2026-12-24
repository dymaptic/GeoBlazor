// override generated code in this file
import Font from '@arcgis/core/symbols/Font';
import {arcGisObjectRefs, hasValue, jsObjectRefs, lookupGeoBlazorId} from './geoBlazor';

export function buildJsMapFont(dotNetObject: any): any {
    const properties: any = {};

    if (hasValue(dotNetObject.decoration)) {
        properties.decoration = dotNetObject.decoration;
    }
    if (hasValue(dotNetObject.family)) {
        properties.family = dotNetObject.family;
    }
    if (hasValue(dotNetObject.size)) {
        properties.size = dotNetObject.size;
    }
    if (hasValue(dotNetObject.style)) {
        properties.style = dotNetObject.style;
    }
    if (hasValue(dotNetObject.weight)) {
        properties.weight = dotNetObject.weight;
    }

    const jsFont = new Font(properties);
    jsObjectRefs[dotNetObject.id] = jsFont;
    arcGisObjectRefs[dotNetObject.id] = jsFont;

    return jsFont;
}

export function buildDotNetMapFont(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetMapFont: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };
    if (hasValue(jsObject.decoration)) {
        dotNetMapFont.decoration = jsObject.decoration;
    }
    if (hasValue(jsObject.family)) {
        dotNetMapFont.family = jsObject.family;
    }
    if (hasValue(jsObject.size)) {
        dotNetMapFont.size = jsObject.size;
    }
    if (hasValue(jsObject.style)) {
        dotNetMapFont.style = jsObject.style;
    }
    if (hasValue(jsObject.weight)) {
        dotNetMapFont.weight = jsObject.weight;
    }

    const geoBlazorId = lookupGeoBlazorId(jsObject);
    if (hasValue(geoBlazorId)) {
        dotNetMapFont.id = geoBlazorId;
    }

    return dotNetMapFont;
}
