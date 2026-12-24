import { buildDotNetFeaturesOpenOptionsGenerated } from './featuresOpenOptions.gb';
import { buildJsFeaturesOpenOptionsGenerated } from './featuresOpenOptions.gb';

export function buildDotNetFeaturesOpenOptions(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFeaturesOpenOptionsGenerated(jsObject, layerId, viewId);
}

export function buildJsFeaturesOpenOptions(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFeaturesOpenOptionsGenerated(dotNetObject, layerId, viewId);
}
