import { buildDotNetCombinePolicyJSONGenerated } from './combinePolicyJSON.gb';
import { buildJsCombinePolicyJSONGenerated } from './combinePolicyJSON.gb';

export function buildDotNetCombinePolicyJSON(jsObject: any): any {
    return buildDotNetCombinePolicyJSONGenerated(jsObject);
}

export function buildJsCombinePolicyJSON(dotNetObject: any): any {
    return buildJsCombinePolicyJSONGenerated(dotNetObject);
}
