import { buildJsCIMLinearContinuousColorRampGenerated } from './cIMLinearContinuousColorRamp.gb';
import { buildDotNetCIMLinearContinuousColorRampGenerated } from './cIMLinearContinuousColorRamp.gb';

export function buildDotNetCIMLinearContinuousColorRamp(jsObject: any): any {
    return buildDotNetCIMLinearContinuousColorRampGenerated(jsObject);
}

export function buildJsCIMLinearContinuousColorRamp(dotNetObject: any): any {
    return buildJsCIMLinearContinuousColorRampGenerated(dotNetObject);
}
