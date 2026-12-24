import { buildDotNetPropagatorJSONGenerated } from './propagatorJSON.gb';
import { buildJsPropagatorJSONGenerated } from './propagatorJSON.gb';

export function buildDotNetPropagatorJSON(jsObject: any): any {
    return buildDotNetPropagatorJSONGenerated(jsObject);
}

export function buildJsPropagatorJSON(dotNetObject: any): any {
    return buildJsPropagatorJSONGenerated(dotNetObject);
}
