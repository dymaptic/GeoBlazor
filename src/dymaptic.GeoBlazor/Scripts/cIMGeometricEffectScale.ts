import { buildJsCIMGeometricEffectScaleGenerated } from './cIMGeometricEffectScale.gb';
import { buildDotNetCIMGeometricEffectScaleGenerated } from './cIMGeometricEffectScale.gb';

export function buildDotNetCIMGeometricEffectScale(jsObject: any): any {
    return buildDotNetCIMGeometricEffectScaleGenerated(jsObject);
}

export function buildJsCIMGeometricEffectScale(dotNetObject: any): any {
    return buildJsCIMGeometricEffectScaleGenerated(dotNetObject);
}
