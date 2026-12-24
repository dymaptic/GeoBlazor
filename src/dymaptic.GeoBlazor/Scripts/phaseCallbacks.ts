import { buildJsPhaseCallbacksGenerated } from './phaseCallbacks.gb';
import { buildDotNetPhaseCallbacksGenerated } from './phaseCallbacks.gb';

export function buildDotNetPhaseCallbacks(jsObject: any): any {
    return buildDotNetPhaseCallbacksGenerated(jsObject);
}

export function buildJsPhaseCallbacks(dotNetObject: any): any {
    return buildJsPhaseCallbacksGenerated(dotNetObject);
}
