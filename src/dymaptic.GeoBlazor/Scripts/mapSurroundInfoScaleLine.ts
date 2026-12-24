import { buildDotNetMapSurroundInfoScaleLineGenerated } from './mapSurroundInfoScaleLine.gb';
import { buildJsMapSurroundInfoScaleLineGenerated } from './mapSurroundInfoScaleLine.gb';

export function buildDotNetMapSurroundInfoScaleLine(jsObject: any): any {
    return buildDotNetMapSurroundInfoScaleLineGenerated(jsObject);
}

export function buildJsMapSurroundInfoScaleLine(dotNetObject: any): any {
    return buildJsMapSurroundInfoScaleLineGenerated(dotNetObject);
}
