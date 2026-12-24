import { buildJsCIMGeometricEffectArrowGenerated } from './cIMGeometricEffectArrow.gb';
import { buildDotNetCIMGeometricEffectArrowGenerated } from './cIMGeometricEffectArrow.gb';

export function buildDotNetCIMGeometricEffectArrow(jsObject: any): any {
    return buildDotNetCIMGeometricEffectArrowGenerated(jsObject);
}

export function buildJsCIMGeometricEffectArrow(dotNetObject: any): any {
    return buildJsCIMGeometricEffectArrowGenerated(dotNetObject);
}
