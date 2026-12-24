import { buildJsSymbolInfoGenerated } from './symbolInfo.gb';
import { buildDotNetSymbolInfoGenerated } from './symbolInfo.gb';
export function buildDotNetSymbolInfo(jsObject: any): any {
    return buildDotNetSymbolInfoGenerated(jsObject);
}

export function buildJsSymbolInfo(dotNetObject: any): any {
    return buildJsSymbolInfoGenerated(dotNetObject);
}
