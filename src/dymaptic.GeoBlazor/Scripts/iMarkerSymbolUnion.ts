import { buildDotNetIMarkerSymbolUnionGenerated } from './iMarkerSymbolUnion.gb';
import { buildJsIMarkerSymbolUnionGenerated } from './iMarkerSymbolUnion.gb';

export function buildDotNetIMarkerSymbolUnion(jsObject: any): any {
    return buildDotNetIMarkerSymbolUnionGenerated(jsObject);
}

export function buildJsIMarkerSymbolUnion(dotNetObject: any): any {
    return buildJsIMarkerSymbolUnionGenerated(dotNetObject);
}
