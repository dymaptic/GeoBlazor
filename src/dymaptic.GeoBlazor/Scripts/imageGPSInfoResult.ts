import { buildDotNetImageGPSInfoResultGenerated } from './imageGPSInfoResult.gb';
import { buildJsImageGPSInfoResultGenerated } from './imageGPSInfoResult.gb';

export function buildDotNetImageGPSInfoResult(jsObject: any): any {
    return buildDotNetImageGPSInfoResultGenerated(jsObject);
}

export function buildJsImageGPSInfoResult(dotNetObject: any): any {
    return buildJsImageGPSInfoResultGenerated(dotNetObject);
}
