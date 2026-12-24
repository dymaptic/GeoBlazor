import { buildDotNetFunctionBarrierJSONGenerated } from './functionBarrierJSON.gb';
import { buildJsFunctionBarrierJSONGenerated } from './functionBarrierJSON.gb';

export function buildDotNetFunctionBarrierJSON(jsObject: any): any {
    return buildDotNetFunctionBarrierJSONGenerated(jsObject);
}

export function buildJsFunctionBarrierJSON(dotNetObject: any): any {
    return buildJsFunctionBarrierJSONGenerated(dotNetObject);
}
