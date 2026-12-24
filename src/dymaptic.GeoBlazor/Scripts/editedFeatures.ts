import { buildJsEditedFeaturesGenerated } from './editedFeatures.gb';
import { buildDotNetEditedFeaturesGenerated } from './editedFeatures.gb';

export function buildDotNetEditedFeatures(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetEditedFeaturesGenerated(jsObject, layerId, viewId);
}

export function buildJsEditedFeatures(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsEditedFeaturesGenerated(dotNetObject, layerId, viewId);
}
