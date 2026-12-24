import { buildJsCIMGeometricEffectWaveGenerated } from './cIMGeometricEffectWave.gb';
import { buildDotNetCIMGeometricEffectWaveGenerated } from './cIMGeometricEffectWave.gb';

export function buildDotNetCIMGeometricEffectWave(jsObject: any): any {
    return buildDotNetCIMGeometricEffectWaveGenerated(jsObject);
}

export function buildJsCIMGeometricEffectWave(dotNetObject: any): any {
    return buildJsCIMGeometricEffectWaveGenerated(dotNetObject);
}
