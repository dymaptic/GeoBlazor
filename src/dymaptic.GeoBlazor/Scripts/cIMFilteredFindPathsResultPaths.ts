import { buildJsCIMFilteredFindPathsResultPathsGenerated } from './cIMFilteredFindPathsResultPaths.gb';
import { buildDotNetCIMFilteredFindPathsResultPathsGenerated } from './cIMFilteredFindPathsResultPaths.gb';

export function buildDotNetCIMFilteredFindPathsResultPaths(jsObject: any): any {
    return buildDotNetCIMFilteredFindPathsResultPathsGenerated(jsObject);
}

export function buildJsCIMFilteredFindPathsResultPaths(dotNetObject: any): any {
    return buildJsCIMFilteredFindPathsResultPathsGenerated(dotNetObject);
}
