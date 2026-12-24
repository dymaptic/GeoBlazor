import { buildDotNetWFSLayerInfoOptionsGenerated } from './wFSLayerInfoOptions.gb';
import { buildJsWFSLayerInfoOptionsGenerated } from './wFSLayerInfoOptions.gb';

export function buildDotNetWFSLayerInfoOptions(jsObject: any): any {
    return buildDotNetWFSLayerInfoOptionsGenerated(jsObject);
}

export function buildJsWFSLayerInfoOptions(dotNetObject: any): any {
    return buildJsWFSLayerInfoOptionsGenerated(dotNetObject);
}
