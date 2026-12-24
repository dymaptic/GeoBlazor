import { buildDotNetEditedFeaturesUpdateGenerated } from './editedFeaturesUpdate.gb';
import { buildJsEditedFeaturesUpdateGenerated } from './editedFeaturesUpdate.gb';

export function buildDotNetEditedFeaturesUpdate(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetEditedFeaturesUpdateGenerated(jsObject, layerId, viewId);
}

export function buildJsEditedFeaturesUpdate(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsEditedFeaturesUpdateGenerated(dotNetObject, layerId, viewId);
}
