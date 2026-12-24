import { buildJsTypeSchemeForPolygonGenerated } from './typeSchemeForPolygon.gb';
import { buildDotNetTypeSchemeForPolygonGenerated } from './typeSchemeForPolygon.gb';

export function buildDotNetTypeSchemeForPolygon(jsObject: any): any {
    return buildDotNetTypeSchemeForPolygonGenerated(jsObject);
}

export function buildJsTypeSchemeForPolygon(dotNetObject: any): any {
    return buildJsTypeSchemeForPolygonGenerated(dotNetObject);
}
