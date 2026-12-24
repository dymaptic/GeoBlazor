import { buildDotNetLabelExpressionInfoGenerated } from './labelExpressionInfo.gb';
import { buildJsLabelExpressionInfoGenerated } from './labelExpressionInfo.gb';

export function buildDotNetLabelExpressionInfo(jsObject: any): any {
    return buildDotNetLabelExpressionInfoGenerated(jsObject);
}

export function buildJsLabelExpressionInfo(dotNetObject: any): any {
    return buildJsLabelExpressionInfoGenerated(dotNetObject);
}
