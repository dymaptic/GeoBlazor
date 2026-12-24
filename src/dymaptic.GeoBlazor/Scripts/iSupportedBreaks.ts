import { buildDotNetISupportedBreaksGenerated } from './iSupportedBreaks.gb';
import { buildJsISupportedBreaksGenerated } from './iSupportedBreaks.gb';

export function buildDotNetISupportedBreaks(jsObject: any): any {
    return buildDotNetISupportedBreaksGenerated(jsObject);
}

export function buildJsISupportedBreaks(dotNetObject: any): any {
    return buildJsISupportedBreaksGenerated(dotNetObject);
}
