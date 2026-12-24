import { buildDotNetFeatureViewModelPropertiesGenerated } from './featureViewModelProperties.gb';
import { buildJsFeatureViewModelPropertiesGenerated } from './featureViewModelProperties.gb';

export function buildDotNetFeatureViewModelProperties(jsObject: any): any {
    return buildDotNetFeatureViewModelPropertiesGenerated(jsObject);
}

export function buildJsFeatureViewModelProperties(dotNetObject: any): any {
    return buildJsFeatureViewModelPropertiesGenerated(dotNetObject);
}
