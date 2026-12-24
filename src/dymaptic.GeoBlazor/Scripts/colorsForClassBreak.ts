import { buildDotNetColorsForClassBreakGenerated } from './colorsForClassBreak.gb';
import { buildJsColorsForClassBreakGenerated } from './colorsForClassBreak.gb';

export function buildDotNetColorsForClassBreak(jsObject: any): any {
    return buildDotNetColorsForClassBreakGenerated(jsObject);
}

export function buildJsColorsForClassBreak(dotNetObject: any): any {
    return buildJsColorsForClassBreakGenerated(dotNetObject);
}
