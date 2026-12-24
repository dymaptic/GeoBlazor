import { buildDotNetElevationProfilePickResultGenerated } from './elevationProfilePickResult.gb';
import { buildJsElevationProfilePickResultGenerated } from './elevationProfilePickResult.gb';

export function buildDotNetElevationProfilePickResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetElevationProfilePickResultGenerated(jsObject, layerId, viewId);
}

export function buildJsElevationProfilePickResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsElevationProfilePickResultGenerated(dotNetObject, layerId, viewId);
}
