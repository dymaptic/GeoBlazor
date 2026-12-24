import { buildJsCIMGeometricEffectTaperedPolygonGenerated } from './cIMGeometricEffectTaperedPolygon.gb';
import { buildDotNetCIMGeometricEffectTaperedPolygonGenerated } from './cIMGeometricEffectTaperedPolygon.gb';

export function buildDotNetCIMGeometricEffectTaperedPolygon(jsObject: any): any {
    return buildDotNetCIMGeometricEffectTaperedPolygonGenerated(jsObject);
}

export function buildJsCIMGeometricEffectTaperedPolygon(dotNetObject: any): any {
    return buildJsCIMGeometricEffectTaperedPolygonGenerated(dotNetObject);
}
