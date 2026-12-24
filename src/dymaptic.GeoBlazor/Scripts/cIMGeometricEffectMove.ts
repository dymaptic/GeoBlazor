import { buildJsCIMGeometricEffectMoveGenerated } from './cIMGeometricEffectMove.gb';
import { buildDotNetCIMGeometricEffectMoveGenerated } from './cIMGeometricEffectMove.gb';

export function buildDotNetCIMGeometricEffectMove(jsObject: any): any {
    return buildDotNetCIMGeometricEffectMoveGenerated(jsObject);
}

export function buildJsCIMGeometricEffectMove(dotNetObject: any): any {
    return buildJsCIMGeometricEffectMoveGenerated(dotNetObject);
}
