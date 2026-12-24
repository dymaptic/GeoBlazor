import { buildDotNetControlPointGenerated } from './controlPoint.gb';
import { buildJsControlPointGenerated } from './controlPoint.gb';

export function buildDotNetControlPoint(jsObject: any): any {
    return buildDotNetControlPointGenerated(jsObject);
}

export function buildJsControlPoint(dotNetObject: any): any {
    return buildJsControlPointGenerated(dotNetObject);
}
