import { buildDotNetICIMContinuousColorRampGenerated } from './iCIMContinuousColorRamp.gb';
import { buildJsICIMContinuousColorRampGenerated } from './iCIMContinuousColorRamp.gb';

export function buildDotNetICIMContinuousColorRamp(jsObject: any): any {
    return buildDotNetICIMContinuousColorRampGenerated(jsObject);
}

export function buildJsICIMContinuousColorRamp(dotNetObject: any): any {
    return buildJsICIMContinuousColorRampGenerated(dotNetObject);
}
