import { buildJsCIMGeometricEffectEnclosingPolygonGenerated } from './cIMGeometricEffectEnclosingPolygon.gb';
import { buildDotNetCIMGeometricEffectEnclosingPolygonGenerated } from './cIMGeometricEffectEnclosingPolygon.gb';

export function buildDotNetCIMGeometricEffectEnclosingPolygon(jsObject: any): any {
    return buildDotNetCIMGeometricEffectEnclosingPolygonGenerated(jsObject);
}

export function buildJsCIMGeometricEffectEnclosingPolygon(dotNetObject: any): any {
    return buildJsCIMGeometricEffectEnclosingPolygonGenerated(dotNetObject);
}
