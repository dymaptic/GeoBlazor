import { buildJsSplitsResultGenerated } from './splitsResult.gb';
import { buildDotNetSplitsResultGenerated } from './splitsResult.gb';

export function buildDotNetSplitsResult(jsObject: any): any {
    return buildDotNetSplitsResultGenerated(jsObject);
}

export function buildJsSplitsResult(dotNetObject: any): any {
    return buildJsSplitsResultGenerated(dotNetObject);
}
