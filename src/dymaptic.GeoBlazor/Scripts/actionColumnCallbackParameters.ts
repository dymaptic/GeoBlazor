import { buildDotNetActionColumnCallbackParametersGenerated } from './actionColumnCallbackParameters.gb';
import { buildJsActionColumnCallbackParametersGenerated } from './actionColumnCallbackParameters.gb';

export function buildDotNetActionColumnCallbackParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetActionColumnCallbackParametersGenerated(jsObject, layerId, viewId);
}

export function buildJsActionColumnCallbackParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsActionColumnCallbackParametersGenerated(dotNetObject, layerId, viewId);
}
