import { buildJsCIMGeometricEffectDonutGenerated } from './cIMGeometricEffectDonut.gb';
import { buildDotNetCIMGeometricEffectDonutGenerated } from './cIMGeometricEffectDonut.gb';

export function buildDotNetCIMGeometricEffectDonut(jsObject: any): any {
    return buildDotNetCIMGeometricEffectDonutGenerated(jsObject);
}

export function buildJsCIMGeometricEffectDonut(dotNetObject: any): any {
    return buildJsCIMGeometricEffectDonutGenerated(dotNetObject);
}
