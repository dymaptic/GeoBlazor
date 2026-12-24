import { buildDotNetFeatureStoreItemGenerated } from './featureStoreItem.gb';
import { buildJsFeatureStoreItemGenerated } from './featureStoreItem.gb';

export function buildDotNetFeatureStoreItem(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFeatureStoreItemGenerated(jsObject, layerId, viewId);
}

export function buildJsFeatureStoreItem(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFeatureStoreItemGenerated(dotNetObject, layerId, viewId);
}
