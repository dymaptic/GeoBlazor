import { buildDotNetICurveGenerated } from './iCurve.gb';
import { buildJsICurveGenerated } from './iCurve.gb';

export function buildDotNetICurve(jsObject: any): any {
    return buildDotNetICurveGenerated(jsObject);
}

export function buildJsICurve(dotNetObject: any): any {
    return buildJsICurveGenerated(dotNetObject);
}
