// override generated code in this file

import {arcGisObjectRefs, hasValue, jsObjectRefs, lookupGeoBlazorId} from './geoBlazor';
import ActionToggle from '@arcgis/core/support/actions/ActionToggle';

export function buildJsActionToggle(dotNetObject: any): any {
    const properties: any = {};

    if (hasValue(dotNetObject.actionId)) {
        properties.id = dotNetObject.actionId;
    }
    if (hasValue(dotNetObject.active)) {
        properties.active = dotNetObject.active;
    }
    if (hasValue(dotNetObject.className)) {
        properties.className = dotNetObject.className;
    }
    if (hasValue(dotNetObject.disabled)) {
        properties.disabled = dotNetObject.disabled;
    }
    if (hasValue(dotNetObject.icon)) {
        properties.icon = dotNetObject.icon;
    }
    if (hasValue(dotNetObject.title)) {
        properties.title = dotNetObject.title;
    }
    if (hasValue(dotNetObject.value)) {
        properties.value = dotNetObject.value;
    }
    if (hasValue(dotNetObject.visible)) {
        properties.visible = dotNetObject.visible;
    }
    const jsActionToggle = new ActionToggle(properties);

    jsObjectRefs[dotNetObject.id] = jsActionToggle;
    arcGisObjectRefs[dotNetObject.id] = jsActionToggle;

    return jsActionToggle;
}

export function buildDotNetActionToggle(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetActionToggle: any = {};

    if (hasValue(jsObject.id)) {
        dotNetActionToggle.actionId = jsObject.id;
    }

    if (hasValue(jsObject.active)) {
        dotNetActionToggle.active = jsObject.active;
    }

    if (hasValue(jsObject.className)) {
        dotNetActionToggle.className = jsObject.className;
    }

    if (hasValue(jsObject.disabled)) {
        dotNetActionToggle.disabled = jsObject.disabled;
    }

    if (hasValue(jsObject.icon)) {
        dotNetActionToggle.icon = jsObject.icon;
    }

    if (hasValue(jsObject.title)) {
        dotNetActionToggle.title = jsObject.title;
    }

    if (hasValue(jsObject.type)) {
        dotNetActionToggle.type = jsObject.type;
    }

    if (hasValue(jsObject.value)) {
        dotNetActionToggle.value = jsObject.value;
    }

    if (hasValue(jsObject.visible)) {
        dotNetActionToggle.visible = jsObject.visible;
    }
    const geoBlazorId = lookupGeoBlazorId(jsObject);
    if (hasValue(geoBlazorId)) {
        dotNetActionToggle.id = geoBlazorId;
    }

    return dotNetActionToggle;
}
