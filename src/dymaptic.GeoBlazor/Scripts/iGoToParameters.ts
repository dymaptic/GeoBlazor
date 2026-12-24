import { buildJsIGoToParametersGenerated } from './iGoToParameters.gb';
import { buildDotNetIGoToParametersGenerated } from './iGoToParameters.gb';
export function buildDotNetIGoToParameters(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetIGoToParametersGenerated(jsObject, layerId, viewId);
}

export function buildJsIGoToParameters(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsIGoToParametersGenerated(dotNetObject, layerId, viewId);
}
