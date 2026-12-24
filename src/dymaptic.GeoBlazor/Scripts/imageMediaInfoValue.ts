// override generated code in this file

import ImageMediaInfoValue from '@arcgis/core/popup/content/support/ImageMediaInfoValue';
import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';

export function buildJsImageMediaInfoValue(dotNetObject: any): any {
    const properties: any = {};
    if (hasValue(dotNetObject.linkURL)) {
        properties.linkURL = dotNetObject.linkURL;
    }
    if (hasValue(dotNetObject.sourceURL)) {
        properties.sourceURL = dotNetObject.sourceURL;
    }

    const jsImageMediaInfoValue = new ImageMediaInfoValue(properties);

    jsObjectRefs[dotNetObject.id] = jsImageMediaInfoValue;
    arcGisObjectRefs[dotNetObject.id] = jsImageMediaInfoValue;

    return jsImageMediaInfoValue;
}

export function buildDotNetImageMediaInfoValue(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetImageMediaInfoValue: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };
    if (hasValue(jsObject.linkURL)) {
        dotNetImageMediaInfoValue.linkURL = jsObject.linkURL;
    }
    if (hasValue(jsObject.sourceURL)) {
        dotNetImageMediaInfoValue.sourceURL = jsObject.sourceURL;
    }

    if (Object.values(arcGisObjectRefs).includes(jsObject)) {
        for (const k of Object.keys(arcGisObjectRefs)) {
            if (arcGisObjectRefs[k] === jsObject) {
                dotNetImageMediaInfoValue.id = k;
                break;
            }
        }
    }

    return dotNetImageMediaInfoValue;
}
