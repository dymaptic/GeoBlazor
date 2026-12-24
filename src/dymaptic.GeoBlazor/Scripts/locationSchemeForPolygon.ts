import { buildJsLocationSchemeForPolygonGenerated } from './locationSchemeForPolygon.gb';
import { buildDotNetLocationSchemeForPolygonGenerated } from './locationSchemeForPolygon.gb';

export function buildDotNetLocationSchemeForPolygon(jsObject: any): any {
    return buildDotNetLocationSchemeForPolygonGenerated(jsObject);
}

export function buildJsLocationSchemeForPolygon(dotNetObject: any): any {
    return buildJsLocationSchemeForPolygonGenerated(dotNetObject);
}
