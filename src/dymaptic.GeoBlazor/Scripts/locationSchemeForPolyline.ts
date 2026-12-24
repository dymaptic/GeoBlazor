import { buildJsLocationSchemeForPolylineGenerated } from './locationSchemeForPolyline.gb';
import { buildDotNetLocationSchemeForPolylineGenerated } from './locationSchemeForPolyline.gb';

export function buildDotNetLocationSchemeForPolyline(jsObject: any): any {
    return buildDotNetLocationSchemeForPolylineGenerated(jsObject);
}

export function buildJsLocationSchemeForPolyline(dotNetObject: any): any {
    return buildJsLocationSchemeForPolylineGenerated(dotNetObject);
}
