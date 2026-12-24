import { buildJsCIMGeometricEffectSuppressGenerated } from './cIMGeometricEffectSuppress.gb';
import { buildDotNetCIMGeometricEffectSuppressGenerated } from './cIMGeometricEffectSuppress.gb';

export function buildDotNetCIMGeometricEffectSuppress(jsObject: any): any {
    return buildDotNetCIMGeometricEffectSuppressGenerated(jsObject);
}

export function buildJsCIMGeometricEffectSuppress(dotNetObject: any): any {
    return buildJsCIMGeometricEffectSuppressGenerated(dotNetObject);
}
