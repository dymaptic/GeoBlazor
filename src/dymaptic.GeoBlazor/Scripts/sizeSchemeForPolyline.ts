import { buildJsSizeSchemeForPolylineGenerated } from './sizeSchemeForPolyline.gb';
import { buildDotNetSizeSchemeForPolylineGenerated } from './sizeSchemeForPolyline.gb';
export function buildJsSizeSchemeForPolyline(dotNetObject: any): any {
    return buildJsSizeSchemeForPolylineGenerated(dotNetObject);
}     

export function buildDotNetSizeSchemeForPolyline(jsObject: any): any {
    return buildDotNetSizeSchemeForPolylineGenerated(jsObject);
}
