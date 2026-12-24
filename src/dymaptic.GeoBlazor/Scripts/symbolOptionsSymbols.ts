import { buildDotNetSymbolOptionsSymbolsGenerated } from './symbolOptionsSymbols.gb';
import { buildJsSymbolOptionsSymbolsGenerated } from './symbolOptionsSymbols.gb';

export function buildDotNetSymbolOptionsSymbols(jsObject: any): any {
    return buildDotNetSymbolOptionsSymbolsGenerated(jsObject);
}

export function buildJsSymbolOptionsSymbols(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSymbolOptionsSymbolsGenerated(dotNetObject, layerId, viewId);
}
