import { buildJsCSVLayerInfoGenerated } from './cSVLayerInfo.gb';
import { buildDotNetCSVLayerInfoGenerated } from './cSVLayerInfo.gb';

export function buildDotNetCSVLayerInfo(jsObject: any): any {
    return buildDotNetCSVLayerInfoGenerated(jsObject);
}

export function buildJsCSVLayerInfo(dotNetObject: any): any {
    return buildJsCSVLayerInfoGenerated(dotNetObject);
}
