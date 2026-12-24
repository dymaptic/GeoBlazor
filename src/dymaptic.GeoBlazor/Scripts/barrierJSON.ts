import { buildDotNetBarrierJSONGenerated } from './barrierJSON.gb';
import { buildJsBarrierJSONGenerated } from './barrierJSON.gb';

export function buildDotNetBarrierJSON(jsObject: any): any {
    return buildDotNetBarrierJSONGenerated(jsObject);
}

export function buildJsBarrierJSON(dotNetObject: any): any {
    return buildJsBarrierJSONGenerated(dotNetObject);
}
