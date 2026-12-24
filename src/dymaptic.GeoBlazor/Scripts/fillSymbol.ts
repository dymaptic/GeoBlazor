import { buildDotNetFillSymbolGenerated } from './fillSymbol.gb';
import { buildJsFillSymbolGenerated } from './fillSymbol.gb';

export function buildJsFillSymbol(dotNetObject: any): any {
    return buildJsFillSymbolGenerated(dotNetObject);
}     

export function buildDotNetFillSymbol(jsObject: any): any {
    return buildDotNetFillSymbolGenerated(jsObject);
}
