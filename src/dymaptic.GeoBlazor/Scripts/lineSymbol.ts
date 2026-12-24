import { buildJsLineSymbolGenerated } from './lineSymbol.gb';
import { buildDotNetLineSymbolGenerated } from './lineSymbol.gb';

export function buildDotNetLineSymbol(jsObject: any): any {
    return buildDotNetLineSymbolGenerated(jsObject);

}

export function buildJsLineSymbol(dotNetObject: any): any {
    return buildJsLineSymbolGenerated(dotNetObject);
}
