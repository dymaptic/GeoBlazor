import { buildDotNetFeatureServiceEditingCapabilitiesGenerated } from './featureServiceEditingCapabilities.gb';
import { buildJsFeatureServiceEditingCapabilitiesGenerated } from './featureServiceEditingCapabilities.gb';

export function buildDotNetFeatureServiceEditingCapabilities(jsObject: any): any {
    return buildDotNetFeatureServiceEditingCapabilitiesGenerated(jsObject);
}

export function buildJsFeatureServiceEditingCapabilities(dotNetObject: any): any {
    return buildJsFeatureServiceEditingCapabilitiesGenerated(dotNetObject);
}
