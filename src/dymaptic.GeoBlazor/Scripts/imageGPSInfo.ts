import { buildJsImageGPSInfoGenerated } from './imageGPSInfo.gb';
import { buildDotNetImageGPSInfoGenerated } from './imageGPSInfo.gb';

export function buildDotNetImageGPSInfo(jsObject: any): any {
    return buildDotNetImageGPSInfoGenerated(jsObject);
}

export function buildJsImageGPSInfo(dotNetObject: any): any {
    return buildJsImageGPSInfoGenerated(dotNetObject);
}
