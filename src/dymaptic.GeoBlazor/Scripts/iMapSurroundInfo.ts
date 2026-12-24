import { buildDotNetIMapSurroundInfoGenerated } from './iMapSurroundInfo.gb';
import { buildJsIMapSurroundInfoGenerated } from './iMapSurroundInfo.gb';

export function buildDotNetIMapSurroundInfo(jsObject: any): any {
    return buildDotNetIMapSurroundInfoGenerated(jsObject);
}

export function buildJsIMapSurroundInfo(dotNetObject: any): any {
    return buildJsIMapSurroundInfoGenerated(dotNetObject);
}
