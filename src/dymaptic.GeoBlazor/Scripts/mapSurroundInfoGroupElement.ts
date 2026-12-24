import { buildDotNetMapSurroundInfoGroupElementGenerated } from './mapSurroundInfoGroupElement.gb';
import { buildJsMapSurroundInfoGroupElementGenerated } from './mapSurroundInfoGroupElement.gb';

export function buildDotNetMapSurroundInfoGroupElement(jsObject: any): any {
    return buildDotNetMapSurroundInfoGroupElementGenerated(jsObject);
}

export function buildJsMapSurroundInfoGroupElement(dotNetObject: any): any {
    return buildJsMapSurroundInfoGroupElementGenerated(dotNetObject);
}
