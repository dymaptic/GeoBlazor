import { buildDotNetFeatureServiceDataCapabilitiesGenerated } from './featureServiceDataCapabilities.gb';
import { buildJsFeatureServiceDataCapabilitiesGenerated } from './featureServiceDataCapabilities.gb';

export function buildDotNetFeatureServiceDataCapabilities(jsObject: any): any {
    return buildDotNetFeatureServiceDataCapabilitiesGenerated(jsObject);
}

export function buildJsFeatureServiceDataCapabilities(dotNetObject: any): any {
    return buildJsFeatureServiceDataCapabilitiesGenerated(dotNetObject);
}
