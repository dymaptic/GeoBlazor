import { buildDotNetIdentifyResultGenerated } from './identifyResult.gb';
import { buildJsIdentifyResultGenerated } from './identifyResult.gb';

export function buildDotNetIdentifyResult(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetIdentifyResultGenerated(jsObject, layerId, viewId);
}

export function buildJsIdentifyResult(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsIdentifyResultGenerated(dotNetObject, layerId, viewId);
}
