import { buildDotNetFeaturesTypeGenerated } from './featuresType.gb';
import { buildJsFeaturesTypeGenerated } from './featuresType.gb';

export function buildDotNetFeaturesType(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFeaturesTypeGenerated(jsObject, layerId, viewId);
}

export function buildJsFeaturesType(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFeaturesTypeGenerated(dotNetObject, layerId, viewId);
}
