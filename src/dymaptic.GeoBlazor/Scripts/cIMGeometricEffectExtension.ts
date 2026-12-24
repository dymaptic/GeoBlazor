import { buildJsCIMGeometricEffectExtensionGenerated } from './cIMGeometricEffectExtension.gb';
import { buildDotNetCIMGeometricEffectExtensionGenerated } from './cIMGeometricEffectExtension.gb';

export function buildDotNetCIMGeometricEffectExtension(jsObject: any): any {
    return buildDotNetCIMGeometricEffectExtensionGenerated(jsObject);
}

export function buildJsCIMGeometricEffectExtension(dotNetObject: any): any {
    return buildJsCIMGeometricEffectExtensionGenerated(dotNetObject);
}
