import { buildDotNetSizeSchemeForPolygonGenerated } from './sizeSchemeForPolygon.gb';
import { buildJsSizeSchemeForPolygonGenerated } from './sizeSchemeForPolygon.gb';
export function buildJsSizeSchemeForPolygon(dotNetObject: any): any {
    return buildJsSizeSchemeForPolygonGenerated(dotNetObject);
}     

export function buildDotNetSizeSchemeForPolygon(jsObject: any): any {
    return buildDotNetSizeSchemeForPolygonGenerated(jsObject);
}
