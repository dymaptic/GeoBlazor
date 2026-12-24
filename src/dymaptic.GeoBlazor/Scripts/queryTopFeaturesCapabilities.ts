import { buildDotNetQueryTopFeaturesCapabilitiesGenerated } from './queryTopFeaturesCapabilities.gb';
import { buildJsQueryTopFeaturesCapabilitiesGenerated } from './queryTopFeaturesCapabilities.gb';

export function buildDotNetQueryTopFeaturesCapabilities(jsObject: any): any {
    return buildDotNetQueryTopFeaturesCapabilitiesGenerated(jsObject);
}

export function buildJsQueryTopFeaturesCapabilities(dotNetObject: any): any {
    return buildJsQueryTopFeaturesCapabilitiesGenerated(dotNetObject);
}
