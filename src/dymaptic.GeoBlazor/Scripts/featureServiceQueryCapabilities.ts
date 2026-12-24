import { buildDotNetFeatureServiceQueryCapabilitiesGenerated } from './featureServiceQueryCapabilities.gb';
import { buildJsFeatureServiceQueryCapabilitiesGenerated } from './featureServiceQueryCapabilities.gb';

export function buildDotNetFeatureServiceQueryCapabilities(jsObject: any): any {
    return buildDotNetFeatureServiceQueryCapabilitiesGenerated(jsObject);
}

export function buildJsFeatureServiceQueryCapabilities(dotNetObject: any): any {
    return buildJsFeatureServiceQueryCapabilitiesGenerated(dotNetObject);
}
