
// override generated code in this file
import ElementExpressionInfo from '@arcgis/core/popup/ElementExpressionInfo';
import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';

export function buildJsElementExpressionInfo(dotNetObject: any): any {
    const jsElementExpressionInfo = new ElementExpressionInfo();

    if (hasValue(dotNetObject.expression)) {
        jsElementExpressionInfo.expression = dotNetObject.expression;
    }
    // ArcGIS 5 declares returnType as a read-only getter fixed at 'dictionary', which is the only member the
    // GeoBlazor ElementExpressionInfoReturnType enum has, so there is nothing left to assign.
    if (hasValue(dotNetObject.title)) {
        jsElementExpressionInfo.title = dotNetObject.title;
    }

    jsObjectRefs[dotNetObject.id] = jsElementExpressionInfo;
    arcGisObjectRefs[dotNetObject.id] = jsElementExpressionInfo;

    return jsElementExpressionInfo;
}

export function buildDotNetElementExpressionInfo(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetElementExpressionInfo: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };
    if (hasValue(jsObject.expression)) {
        dotNetElementExpressionInfo.expression = jsObject.expression;
    }
    if (hasValue(jsObject.returnType)) {
        dotNetElementExpressionInfo.returnType = jsObject.returnType;
    }
    if (hasValue(jsObject.title)) {
        dotNetElementExpressionInfo.title = jsObject.title;
    }

    if (Object.values(arcGisObjectRefs).includes(jsObject)) {
        for (const k of Object.keys(arcGisObjectRefs)) {
            if (arcGisObjectRefs[k] === jsObject) {
                dotNetElementExpressionInfo.id = k;
                break;
            }
        }
    }

    return dotNetElementExpressionInfo;
}
