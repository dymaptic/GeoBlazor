import { buildJsWFSLayerInfoGenerated } from './wFSLayerInfo.gb';
import { buildDotNetWFSLayerInfoGenerated } from './wFSLayerInfo.gb';

export function buildJsWFSLayerInfo(dotNetObject: any): any {
    return buildJsWFSLayerInfoGenerated(dotNetObject);
}

export function buildDotNetWFSLayerInfo(jsObject: any): any {
    return buildDotNetWFSLayerInfoGenerated(jsObject);
}
