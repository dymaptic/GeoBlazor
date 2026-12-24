import { buildJsCIMFilteredFindPathsResultJSONGenerated } from './cIMFilteredFindPathsResultJSON.gb';
import { buildDotNetCIMFilteredFindPathsResultJSONGenerated } from './cIMFilteredFindPathsResultJSON.gb';

export function buildDotNetCIMFilteredFindPathsResultJSON(jsObject: any): any {
    return buildDotNetCIMFilteredFindPathsResultJSONGenerated(jsObject);
}

export function buildJsCIMFilteredFindPathsResultJSON(dotNetObject: any): any {
    return buildJsCIMFilteredFindPathsResultJSONGenerated(dotNetObject);
}
