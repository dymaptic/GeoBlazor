import { buildJsPredominanceSchemeForPolylineGenerated } from './predominanceSchemeForPolyline.gb';
import { buildDotNetPredominanceSchemeForPolylineGenerated } from './predominanceSchemeForPolyline.gb';
export function buildDotNetPredominanceSchemeForPolyline(jsObject: any): any {
    return buildDotNetPredominanceSchemeForPolylineGenerated(jsObject);
}

export function buildJsPredominanceSchemeForPolyline(dotNetObject: any): any {
    return buildJsPredominanceSchemeForPolylineGenerated(dotNetObject);
}
