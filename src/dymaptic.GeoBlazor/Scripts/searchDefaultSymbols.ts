import { buildDotNetSearchDefaultSymbolsGenerated } from './searchDefaultSymbols.gb';
import { buildJsSearchDefaultSymbolsGenerated } from './searchDefaultSymbols.gb';

export function buildDotNetSearchDefaultSymbols(jsObject: any): any {
    return buildDotNetSearchDefaultSymbolsGenerated(jsObject);
}

export function buildJsSearchDefaultSymbols(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSearchDefaultSymbolsGenerated(dotNetObject, layerId, viewId);
}
