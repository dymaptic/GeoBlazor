import { buildDotNetISupportedBreakValueGenerated } from './iSupportedBreakValue.gb';
import { buildJsISupportedBreakValueGenerated } from './iSupportedBreakValue.gb';

export function buildDotNetISupportedBreakValue(jsObject: any): any {
    return buildDotNetISupportedBreakValueGenerated(jsObject);
}

export function buildJsISupportedBreakValue(dotNetObject: any): any {
    return buildJsISupportedBreakValueGenerated(dotNetObject);
}
