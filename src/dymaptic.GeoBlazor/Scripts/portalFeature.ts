import { buildDotNetPortalFeatureGenerated } from './portalFeature.gb';
import { buildJsPortalFeatureGenerated } from './portalFeature.gb';

export function buildDotNetPortalFeature(jsObject: any): any {
    return buildDotNetPortalFeatureGenerated(jsObject);
}

export function buildJsPortalFeature(dotNetObject: any): any {
    return buildJsPortalFeatureGenerated(dotNetObject);
}
