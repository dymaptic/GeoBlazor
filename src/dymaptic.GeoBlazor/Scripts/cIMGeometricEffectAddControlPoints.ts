import { buildJsCIMGeometricEffectAddControlPointsGenerated } from './cIMGeometricEffectAddControlPoints.gb';
import { buildDotNetCIMGeometricEffectAddControlPointsGenerated } from './cIMGeometricEffectAddControlPoints.gb';

export function buildDotNetCIMGeometricEffectAddControlPoints(jsObject: any): any {
    return buildDotNetCIMGeometricEffectAddControlPointsGenerated(jsObject);
}

export function buildJsCIMGeometricEffectAddControlPoints(dotNetObject: any): any {
    return buildJsCIMGeometricEffectAddControlPointsGenerated(dotNetObject);
}
