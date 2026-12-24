import { buildDotNetPopupExpressionInfoGenerated } from './popupExpressionInfo.gb';

import popupExpressionInfo from '@arcgis/core/popup/ExpressionInfo';
import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';

export function buildJsPopupExpressionInfo(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    const properties: any = {};

    if (hasValue(dotNetObject.expression)) {
        properties.expression = dotNetObject.expression;
    }
    if (hasValue(dotNetObject.name)) {
        properties.name = dotNetObject.name;
    }
    if (hasValue(dotNetObject.returnType)) {
        properties.returnType = dotNetObject.returnType;
    }
    if (hasValue(dotNetObject.title)) {
        properties.title = dotNetObject.title;
    }
    const jspopupExpressionInfo = new popupExpressionInfo(properties);

    jsObjectRefs[dotNetObject.id] = jspopupExpressionInfo;
    arcGisObjectRefs[dotNetObject.id] = jspopupExpressionInfo;

    return jspopupExpressionInfo;
}     

export function buildDotNetPopupExpressionInfo(jsObject: any): any {
    return buildDotNetPopupExpressionInfoGenerated(jsObject);
}
