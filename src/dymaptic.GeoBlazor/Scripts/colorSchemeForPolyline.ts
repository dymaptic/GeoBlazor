import { buildJsColorSchemeForPolylineGenerated } from './colorSchemeForPolyline.gb';
import { buildDotNetColorSchemeForPolylineGenerated } from './colorSchemeForPolyline.gb';

export function buildDotNetColorSchemeForPolyline(jsObject: any): any {
    return buildDotNetColorSchemeForPolylineGenerated(jsObject);
}

export function buildJsColorSchemeForPolyline(dotNetObject: any): any {
    return buildJsColorSchemeForPolylineGenerated(dotNetObject);
}
