import { buildDotNetActionColumnDisabledParametersGenerated } from './actionColumnDisabledParameters.gb';
import { buildJsActionColumnDisabledParametersGenerated } from './actionColumnDisabledParameters.gb';

export function buildDotNetActionColumnDisabledParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetActionColumnDisabledParametersGenerated(jsObject, layerId, viewId);
}

export function buildJsActionColumnDisabledParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsActionColumnDisabledParametersGenerated(dotNetObject, layerId, viewId);
}
