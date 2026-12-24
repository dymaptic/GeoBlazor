import { buildDotNetBezierCurveGenerated } from './bezierCurve.gb';
import { buildJsBezierCurveGenerated } from './bezierCurve.gb';

export function buildDotNetBezierCurve(jsObject: any): any {
    return buildDotNetBezierCurveGenerated(jsObject);
}

export function buildJsBezierCurve(dotNetObject: any): any {
    return buildJsBezierCurveGenerated(dotNetObject);
}
