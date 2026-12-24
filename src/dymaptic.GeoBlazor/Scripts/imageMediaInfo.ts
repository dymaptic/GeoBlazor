// override generated code in this file
import ImageMediaInfo from '@arcgis/core/popup/content/ImageMediaInfo';
import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';
import {buildDotNetImageMediaInfoValue, buildJsImageMediaInfoValue} from './imageMediaInfoValue';

export function buildJsImageMediaInfo(dotNetObject: any): any {
    const properties: any = {};
    if (hasValue(dotNetObject.value)) {
        properties.value = buildJsImageMediaInfoValue(dotNetObject.value) as any;
    }

    if (hasValue(dotNetObject.altText)) {
        properties.altText = dotNetObject.altText;
    }
    if (hasValue(dotNetObject.caption)) {
        properties.caption = dotNetObject.caption;
    }
    if (hasValue(dotNetObject.refreshInterval)) {
        properties.refreshInterval = dotNetObject.refreshInterval;
    }
    if (hasValue(dotNetObject.title)) {
        properties.title = dotNetObject.title;
    }

    const jsImageMediaInfo = new ImageMediaInfo(properties);
    
    jsObjectRefs[dotNetObject.id] = jsImageMediaInfo;
    arcGisObjectRefs[dotNetObject.id] = jsImageMediaInfo;

    return jsImageMediaInfo;
}

export function buildDotNetImageMediaInfo(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetImageMediaInfo: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };
    if (hasValue(jsObject.value)) {
        dotNetImageMediaInfo.value = buildDotNetImageMediaInfoValue(jsObject.value);
    }
    if (hasValue(jsObject.altText)) {
        dotNetImageMediaInfo.altText = jsObject.altText;
    }
    if (hasValue(jsObject.caption)) {
        dotNetImageMediaInfo.caption = jsObject.caption;
    }
    if (hasValue(jsObject.refreshInterval)) {
        dotNetImageMediaInfo.refreshInterval = jsObject.refreshInterval;
    }
    if (hasValue(jsObject.title)) {
        dotNetImageMediaInfo.title = jsObject.title;
    }
    if (hasValue(jsObject.type)) {
        dotNetImageMediaInfo.type = jsObject.type;
    }

    if (Object.values(arcGisObjectRefs).includes(jsObject)) {
        for (const k of Object.keys(arcGisObjectRefs)) {
            if (arcGisObjectRefs[k] === jsObject) {
                dotNetImageMediaInfo.id = k;
                break;
            }
        }
    }

    return dotNetImageMediaInfo;
}
