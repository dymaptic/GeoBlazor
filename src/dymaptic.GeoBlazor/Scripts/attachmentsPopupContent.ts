// override generated code in this file
import AttachmentsContent from '@arcgis/core/popup/content/AttachmentsContent';
import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';

export function buildJsAttachmentsPopupContent(dotNetObject: any): any {
    const properties: any = {};    

    if (hasValue(dotNetObject.description)) {
        properties.description = dotNetObject.description;
    }
    if (hasValue(dotNetObject.displayType)) {
        properties.displayType = dotNetObject.displayType;
    }
    if (hasValue(dotNetObject.title)) {
        properties.title = dotNetObject.title;
    }

    const jsAttachmentsContent = new AttachmentsContent(properties);
    jsObjectRefs[dotNetObject.id] = jsAttachmentsContent;
    arcGisObjectRefs[dotNetObject.id] = jsAttachmentsContent;

    return jsAttachmentsContent;
}

export function buildDotNetAttachmentsPopupContent(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetAttachmentsPopupContent: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };

    if (hasValue(jsObject.description)) {
        dotNetAttachmentsPopupContent.description = jsObject.description;
    }
    if (hasValue(jsObject.displayType)) {
        dotNetAttachmentsPopupContent.displayType = jsObject.displayType;
    }
    if (hasValue(jsObject.title)) {
        dotNetAttachmentsPopupContent.title = jsObject.title;
    }
    if (hasValue(jsObject.type)) {
        dotNetAttachmentsPopupContent.type = jsObject.type;
    }

    if (Object.values(arcGisObjectRefs).includes(jsObject)) {
        for (const k of Object.keys(arcGisObjectRefs)) {
            if (arcGisObjectRefs[k] === jsObject) {
                dotNetAttachmentsPopupContent.id = k;
                break;
            }
        }
    }

    return dotNetAttachmentsPopupContent;
}
