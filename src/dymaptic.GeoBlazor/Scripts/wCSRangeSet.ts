import { buildJsWCSRangeSetGenerated } from './wCSRangeSet.gb';
import { buildDotNetWCSRangeSetGenerated } from './wCSRangeSet.gb';

export function buildDotNetWCSRangeSet(jsObject: any): any {
    return buildDotNetWCSRangeSetGenerated(jsObject);
}

export function buildJsWCSRangeSet(dotNetObject: any): any {
    return buildJsWCSRangeSetGenerated(dotNetObject);
}
