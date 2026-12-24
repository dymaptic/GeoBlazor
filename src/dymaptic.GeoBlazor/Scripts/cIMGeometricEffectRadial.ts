import { buildJsCIMGeometricEffectRadialGenerated } from './cIMGeometricEffectRadial.gb';
import { buildDotNetCIMGeometricEffectRadialGenerated } from './cIMGeometricEffectRadial.gb';

export function buildDotNetCIMGeometricEffectRadial(jsObject: any): any {
    return buildDotNetCIMGeometricEffectRadialGenerated(jsObject);
}

export function buildJsCIMGeometricEffectRadial(dotNetObject: any): any {
    return buildJsCIMGeometricEffectRadialGenerated(dotNetObject);
}
