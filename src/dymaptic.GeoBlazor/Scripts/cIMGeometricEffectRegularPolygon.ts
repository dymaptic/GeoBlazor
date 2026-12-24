import { buildJsCIMGeometricEffectRegularPolygonGenerated } from './cIMGeometricEffectRegularPolygon.gb';
import { buildDotNetCIMGeometricEffectRegularPolygonGenerated } from './cIMGeometricEffectRegularPolygon.gb';

export function buildDotNetCIMGeometricEffectRegularPolygon(jsObject: any): any {
    return buildDotNetCIMGeometricEffectRegularPolygonGenerated(jsObject);
}

export function buildJsCIMGeometricEffectRegularPolygon(dotNetObject: any): any {
    return buildJsCIMGeometricEffectRegularPolygonGenerated(dotNetObject);
}
