import { buildDotNetWCSRangeAxisGenerated } from './wCSRangeAxis.gb';
import { buildJsWCSRangeAxisGenerated } from './wCSRangeAxis.gb';

export function buildDotNetWCSRangeAxis(jsObject: any): any {
    return buildDotNetWCSRangeAxisGenerated(jsObject);
}

export function buildJsWCSRangeAxis(dotNetObject: any): any {
    return buildJsWCSRangeAxisGenerated(dotNetObject);
}
