import { buildDotNetLayerFeatureFilterPropertiesGenerated } from './layerFeatureFilterProperties.gb';
import { buildJsLayerFeatureFilterPropertiesGenerated } from './layerFeatureFilterProperties.gb';

export function buildDotNetLayerFeatureFilterProperties(jsObject: any): any {
    return buildDotNetLayerFeatureFilterPropertiesGenerated(jsObject);
}

export function buildJsLayerFeatureFilterProperties(dotNetObject: any): any {
    return buildJsLayerFeatureFilterPropertiesGenerated(dotNetObject);
}
