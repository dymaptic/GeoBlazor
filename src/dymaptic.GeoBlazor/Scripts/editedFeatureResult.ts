import { buildDotNetEditedFeatureResultGenerated } from './editedFeatureResult.gb';
import { buildJsEditedFeatureResultGenerated } from './editedFeatureResult.gb';
// override generated code in this file
export function buildJsEditedFeatureResult(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsEditedFeatureResultGenerated(dotNetObject, layerId, viewId);
}

export function buildDotNetEditedFeatureResult(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetEditedFeatureResultGenerated(jsObject, layerId, viewId);
}
