import { buildDotNetDimensionLayerViewPropertiesGenerated } from './dimensionLayerViewProperties.gb';
import { buildJsDimensionLayerViewPropertiesGenerated } from './dimensionLayerViewProperties.gb';

export function buildDotNetDimensionLayerViewProperties(jsObject: any): any {
    return buildDotNetDimensionLayerViewPropertiesGenerated(jsObject);
}

export function buildJsDimensionLayerViewProperties(dotNetObject: any): any {
    return buildJsDimensionLayerViewPropertiesGenerated(dotNetObject);
}
