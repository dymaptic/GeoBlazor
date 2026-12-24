import { buildDotNetSymbolLayerDrawingGenerated } from './symbolLayerDrawing.gb';
import { buildJsSymbolLayerDrawingGenerated } from './symbolLayerDrawing.gb';

export function buildDotNetSymbolLayerDrawing(jsObject: any): any {
    return buildDotNetSymbolLayerDrawingGenerated(jsObject);
}

export function buildJsSymbolLayerDrawing(dotNetObject: any): any {
    return buildJsSymbolLayerDrawingGenerated(dotNetObject);
}
