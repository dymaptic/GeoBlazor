import { buildJsCIMGeometricEffectJogGenerated } from './cIMGeometricEffectJog.gb';
import { buildDotNetCIMGeometricEffectJogGenerated } from './cIMGeometricEffectJog.gb';

export function buildDotNetCIMGeometricEffectJog(jsObject: any): any {
    return buildDotNetCIMGeometricEffectJogGenerated(jsObject);
}

export function buildJsCIMGeometricEffectJog(dotNetObject: any): any {
    return buildJsCIMGeometricEffectJogGenerated(dotNetObject);
}
