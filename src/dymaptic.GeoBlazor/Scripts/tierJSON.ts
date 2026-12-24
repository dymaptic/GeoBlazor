import { buildDotNetTierJSONGenerated } from './tierJSON.gb';
import { buildJsTierJSONGenerated } from './tierJSON.gb';

export function buildDotNetTierJSON(jsObject: any): any {
    return buildDotNetTierJSONGenerated(jsObject);
}

export function buildJsTierJSON(dotNetObject: any): any {
    return buildJsTierJSONGenerated(dotNetObject);
}
