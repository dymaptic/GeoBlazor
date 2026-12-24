import { buildDotNetSymbolOptionsGenerated } from './symbolOptions.gb';
import { buildJsSymbolOptionsGenerated } from './symbolOptions.gb';

export function buildDotNetSymbolOptions(jsObject: any): any {
    return buildDotNetSymbolOptionsGenerated(jsObject);
}

export function buildJsSymbolOptions(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSymbolOptionsGenerated(dotNetObject, layerId, viewId);
}
