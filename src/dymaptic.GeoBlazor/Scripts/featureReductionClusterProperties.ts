import { buildDotNetFeatureReductionClusterPropertiesGenerated } from './featureReductionClusterProperties.gb';
import { buildJsFeatureReductionClusterPropertiesGenerated } from './featureReductionClusterProperties.gb';

export function buildDotNetFeatureReductionClusterProperties(jsObject: any): any {
    return buildDotNetFeatureReductionClusterPropertiesGenerated(jsObject);
}

export function buildJsFeatureReductionClusterProperties(dotNetObject: any): any {
    return buildJsFeatureReductionClusterPropertiesGenerated(dotNetObject);
}
