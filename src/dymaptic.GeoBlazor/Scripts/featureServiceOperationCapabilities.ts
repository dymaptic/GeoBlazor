import { buildDotNetFeatureServiceOperationCapabilitiesGenerated } from './featureServiceOperationCapabilities.gb';
import { buildJsFeatureServiceOperationCapabilitiesGenerated } from './featureServiceOperationCapabilities.gb';

export function buildDotNetFeatureServiceOperationCapabilities(jsObject: any): any {
    return buildDotNetFeatureServiceOperationCapabilitiesGenerated(jsObject);
}

export function buildJsFeatureServiceOperationCapabilities(dotNetObject: any): any {
    return buildJsFeatureServiceOperationCapabilitiesGenerated(dotNetObject);
}
