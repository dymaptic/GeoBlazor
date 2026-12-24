import { buildDotNetIFillSymbolUnionGenerated } from './iFillSymbolUnion.gb';
import { buildJsIFillSymbolUnionGenerated } from './iFillSymbolUnion.gb';

export function buildDotNetIFillSymbolUnion(jsObject: any): any {
    return buildDotNetIFillSymbolUnionGenerated(jsObject);
}

export function buildJsIFillSymbolUnion(dotNetObject: any): any {
    return buildJsIFillSymbolUnionGenerated(dotNetObject);
}
