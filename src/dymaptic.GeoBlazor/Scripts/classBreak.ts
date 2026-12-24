import { buildDotNetClassBreakGenerated } from './classBreak.gb';
import { buildJsClassBreakGenerated } from './classBreak.gb';

export function buildDotNetClassBreak(jsObject: any): any {
    return buildDotNetClassBreakGenerated(jsObject);
}

export function buildJsClassBreak(dotNetObject: any): any {
    return buildJsClassBreakGenerated(dotNetObject);
}
