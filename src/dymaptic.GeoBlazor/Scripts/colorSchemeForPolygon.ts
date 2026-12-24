import { buildJsColorSchemeForPolygonGenerated } from './colorSchemeForPolygon.gb';
import { buildDotNetColorSchemeForPolygonGenerated } from './colorSchemeForPolygon.gb';

export function buildDotNetColorSchemeForPolygon(jsObject: any): any {
    return buildDotNetColorSchemeForPolygonGenerated(jsObject);
}

export function buildJsColorSchemeForPolygon(dotNetObject: any): any {
    return buildJsColorSchemeForPolygonGenerated(dotNetObject);
}
