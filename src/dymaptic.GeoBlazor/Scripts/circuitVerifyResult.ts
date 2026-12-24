import { buildDotNetCircuitVerifyResultGenerated } from './circuitVerifyResult.gb';
import { buildJsCircuitVerifyResultGenerated } from './circuitVerifyResult.gb';

export function buildDotNetCircuitVerifyResult(jsObject: any): any {
    return buildDotNetCircuitVerifyResultGenerated(jsObject);
}

export function buildJsCircuitVerifyResult(dotNetObject: any): any {
    return buildJsCircuitVerifyResultGenerated(dotNetObject);
}
