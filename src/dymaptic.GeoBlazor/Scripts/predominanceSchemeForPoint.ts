import { buildJsPredominanceSchemeForPointGenerated } from './predominanceSchemeForPoint.gb';
import { buildDotNetPredominanceSchemeForPointGenerated } from './predominanceSchemeForPoint.gb';

export function buildDotNetPredominanceSchemeForPoint(jsObject: any): any {
    return buildDotNetPredominanceSchemeForPointGenerated(jsObject);
}

export function buildJsPredominanceSchemeForPoint(dotNetObject: any): any {
    return buildJsPredominanceSchemeForPointGenerated(dotNetObject);
}
