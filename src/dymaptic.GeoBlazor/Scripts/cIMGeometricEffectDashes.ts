import { buildJsCIMGeometricEffectDashesGenerated } from './cIMGeometricEffectDashes.gb';
import { buildDotNetCIMGeometricEffectDashesGenerated } from './cIMGeometricEffectDashes.gb';

export function buildDotNetCIMGeometricEffectDashes(jsObject: any): any {
    return buildDotNetCIMGeometricEffectDashesGenerated(jsObject);
}

export function buildJsCIMGeometricEffectDashes(dotNetObject: any): any {
    return buildJsCIMGeometricEffectDashesGenerated(dotNetObject);
}
