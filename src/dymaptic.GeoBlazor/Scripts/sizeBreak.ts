import { buildDotNetSizeBreakGenerated } from './sizeBreak.gb';
import { buildJsSizeBreakGenerated } from './sizeBreak.gb';

export function buildDotNetSizeBreak(jsObject: any): any {
    return buildDotNetSizeBreakGenerated(jsObject);
}

export function buildJsSizeBreak(dotNetObject: any): any {
    return buildJsSizeBreakGenerated(dotNetObject);
}
