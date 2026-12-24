import { buildJsCIMGeometricEffectBufferGenerated } from './cIMGeometricEffectBuffer.gb';
import { buildDotNetCIMGeometricEffectBufferGenerated } from './cIMGeometricEffectBuffer.gb';

export function buildDotNetCIMGeometricEffectBuffer(jsObject: any): any {
    return buildDotNetCIMGeometricEffectBufferGenerated(jsObject);
}

export function buildJsCIMGeometricEffectBuffer(dotNetObject: any): any {
    return buildJsCIMGeometricEffectBufferGenerated(dotNetObject);
}
