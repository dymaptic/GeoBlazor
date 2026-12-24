import { buildJsExpressionContentGenerated } from './expressionContent.gb';
import { buildDotNetExpressionContentGenerated } from './expressionContent.gb';

export function buildDotNetExpressionContent(jsObject: any): any {
    return buildDotNetExpressionContentGenerated(jsObject);
}

export function buildJsExpressionContent(dotNetObject: any): any {
    return buildJsExpressionContentGenerated(dotNetObject);
}
