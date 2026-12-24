import { buildJsTypeSchemeForPolylineGenerated } from './typeSchemeForPolyline.gb';
import { buildDotNetTypeSchemeForPolylineGenerated } from './typeSchemeForPolyline.gb';

export function buildDotNetTypeSchemeForPolyline(jsObject: any): any {
    return buildDotNetTypeSchemeForPolylineGenerated(jsObject);
}

export function buildJsTypeSchemeForPolyline(dotNetObject: any): any {
    return buildJsTypeSchemeForPolylineGenerated(dotNetObject);
}
