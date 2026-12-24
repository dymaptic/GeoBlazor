import { buildJsCIMGeometricEffectReverseGenerated } from './cIMGeometricEffectReverse.gb';
import { buildDotNetCIMGeometricEffectReverseGenerated } from './cIMGeometricEffectReverse.gb';

export function buildDotNetCIMGeometricEffectReverse(jsObject: any): any {
    return buildDotNetCIMGeometricEffectReverseGenerated(jsObject);
}

export function buildJsCIMGeometricEffectReverse(dotNetObject: any): any {
    return buildJsCIMGeometricEffectReverseGenerated(dotNetObject);
}
