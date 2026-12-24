import { buildJsCIMGeometricEffectCutGenerated } from './cIMGeometricEffectCut.gb';
import { buildDotNetCIMGeometricEffectCutGenerated } from './cIMGeometricEffectCut.gb';

export function buildDotNetCIMGeometricEffectCut(jsObject: any): any {
    return buildDotNetCIMGeometricEffectCutGenerated(jsObject);
}

export function buildJsCIMGeometricEffectCut(dotNetObject: any): any {
    return buildJsCIMGeometricEffectCutGenerated(dotNetObject);
}
