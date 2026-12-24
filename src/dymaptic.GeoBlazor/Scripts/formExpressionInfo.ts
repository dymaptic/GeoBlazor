import { buildDotNetFormExpressionInfoGenerated } from './formExpressionInfo.gb';
import { buildJsFormExpressionInfoGenerated } from './formExpressionInfo.gb';

export function buildDotNetFormExpressionInfo(jsObject: any): any {
    return buildDotNetFormExpressionInfoGenerated(jsObject);
}

export function buildJsFormExpressionInfo(dotNetObject: any): any {
    return buildJsFormExpressionInfoGenerated(dotNetObject);
}
