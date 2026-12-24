import { buildDotNetSymbol3DHaloGenerated } from './symbol3DHalo.gb';
import { buildJsSymbol3DHaloGenerated } from './symbol3DHalo.gb';

export function buildDotNetSymbol3DHalo(jsObject: any): any {
    return buildDotNetSymbol3DHaloGenerated(jsObject);
}

export function buildJsSymbol3DHalo(dotNetObject: any): any {
    return buildJsSymbol3DHaloGenerated(dotNetObject);
}
