import { buildDotNetColorClassBreakInfoGenerated } from './colorClassBreakInfo.gb';
import { buildJsColorClassBreakInfoGenerated } from './colorClassBreakInfo.gb';

export function buildDotNetColorClassBreakInfo(jsObject: any): any {
    return buildDotNetColorClassBreakInfoGenerated(jsObject);
}

export function buildJsColorClassBreakInfo(dotNetObject: any): any {
    return buildJsColorClassBreakInfoGenerated(dotNetObject);
}
