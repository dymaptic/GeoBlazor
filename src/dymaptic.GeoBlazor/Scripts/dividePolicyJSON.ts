import { buildDotNetDividePolicyJSONGenerated } from './dividePolicyJSON.gb';
import { buildJsDividePolicyJSONGenerated } from './dividePolicyJSON.gb';

export function buildDotNetDividePolicyJSON(jsObject: any): any {
    return buildDotNetDividePolicyJSONGenerated(jsObject);
}

export function buildJsDividePolicyJSON(dotNetObject: any): any {
    return buildJsDividePolicyJSONGenerated(dotNetObject);
}
