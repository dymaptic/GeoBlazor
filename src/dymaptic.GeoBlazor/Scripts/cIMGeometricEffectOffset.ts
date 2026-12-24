import { buildJsCIMGeometricEffectOffsetGenerated } from './cIMGeometricEffectOffset.gb';
import { buildDotNetCIMGeometricEffectOffsetGenerated } from './cIMGeometricEffectOffset.gb';

export function buildDotNetCIMGeometricEffectOffset(jsObject: any): any {
    return buildDotNetCIMGeometricEffectOffsetGenerated(jsObject);
}

export function buildJsCIMGeometricEffectOffset(dotNetObject: any): any {
    return buildJsCIMGeometricEffectOffsetGenerated(dotNetObject);
}
