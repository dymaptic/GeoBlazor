import { buildJsFetchPopupFeaturesResultGenerated } from './fetchPopupFeaturesResult.gb';
import { buildDotNetFetchPopupFeaturesResultGenerated } from './fetchPopupFeaturesResult.gb';

export function buildJsFetchPopupFeaturesResult(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFetchPopupFeaturesResultGenerated(dotNetObject, layerId, viewId);
}

export function buildDotNetFetchPopupFeaturesResult(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFetchPopupFeaturesResultGenerated(jsObject, layerId, viewId);
}
