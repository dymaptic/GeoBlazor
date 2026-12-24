import { buildJsPredominanceSchemeForPolygonGenerated } from './predominanceSchemeForPolygon.gb';
import { buildDotNetPredominanceSchemeForPolygonGenerated } from './predominanceSchemeForPolygon.gb';
export function buildDotNetPredominanceSchemeForPolygon(jsObject: any): any {
    return buildDotNetPredominanceSchemeForPolygonGenerated(jsObject);
}

export function buildJsPredominanceSchemeForPolygon(dotNetObject: any): any {
    return buildJsPredominanceSchemeForPolygonGenerated(dotNetObject);
}
