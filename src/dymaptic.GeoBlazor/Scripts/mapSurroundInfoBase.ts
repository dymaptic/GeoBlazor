import { buildDotNetMapSurroundInfoBaseGenerated } from './mapSurroundInfoBase.gb';
import { buildJsMapSurroundInfoBaseGenerated } from './mapSurroundInfoBase.gb';

export function buildDotNetMapSurroundInfoBase(jsObject: any): any {
    return buildDotNetMapSurroundInfoBaseGenerated(jsObject);
}

export function buildJsMapSurroundInfoBase(dotNetObject: any): any {
    return buildJsMapSurroundInfoBaseGenerated(dotNetObject);
}
