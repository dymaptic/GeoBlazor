import { buildDotNetVideoGroundControlPointGenerated } from './videoGroundControlPoint.gb';
import { buildJsVideoGroundControlPointGenerated } from './videoGroundControlPoint.gb';

export function buildDotNetVideoGroundControlPoint(jsObject: any): any {
    return buildDotNetVideoGroundControlPointGenerated(jsObject);
}

export function buildJsVideoGroundControlPoint(dotNetObject: any): any {
    return buildJsVideoGroundControlPointGenerated(dotNetObject);
}
