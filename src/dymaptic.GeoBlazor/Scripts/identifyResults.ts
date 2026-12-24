import { buildJsIdentifyResultsGenerated } from './identifyResults.gb';
import { buildDotNetIdentifyResultsGenerated } from './identifyResults.gb';

export function buildDotNetIdentifyResults(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetIdentifyResultsGenerated(jsObject, layerId, viewId);
}

export function buildJsIdentifyResults(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsIdentifyResultsGenerated(dotNetObject, layerId, viewId);
}
