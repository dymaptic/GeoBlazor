import { buildJsSymbol3DMaterialGenerated } from './symbol3DMaterial.gb';
import { buildDotNetSymbol3DMaterialGenerated } from './symbol3DMaterial.gb';

export function buildDotNetSymbol3DMaterial(jsObject: any): any {
    return buildDotNetSymbol3DMaterialGenerated(jsObject);
}

export function buildJsSymbol3DMaterial(dotNetObject: any): any {
    return buildJsSymbol3DMaterialGenerated(dotNetObject);
}
