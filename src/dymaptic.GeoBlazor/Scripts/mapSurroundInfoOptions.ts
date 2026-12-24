import { buildDotNetMapSurroundInfoOptionsGenerated } from './mapSurroundInfoOptions.gb';
import { buildJsMapSurroundInfoOptionsGenerated } from './mapSurroundInfoOptions.gb';

export function buildDotNetMapSurroundInfoOptions(jsObject: any): any {
    return buildDotNetMapSurroundInfoOptionsGenerated(jsObject);
}

export function buildJsMapSurroundInfoOptions(dotNetObject: any): any {
    return buildJsMapSurroundInfoOptionsGenerated(dotNetObject);
}
