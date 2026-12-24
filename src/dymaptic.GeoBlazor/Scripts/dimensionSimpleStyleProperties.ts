import { buildDotNetDimensionSimpleStylePropertiesGenerated } from './dimensionSimpleStyleProperties.gb';
import { buildJsDimensionSimpleStylePropertiesGenerated } from './dimensionSimpleStyleProperties.gb';

export function buildDotNetDimensionSimpleStyleProperties(jsObject: any): any {
    return buildDotNetDimensionSimpleStylePropertiesGenerated(jsObject);
}

export function buildJsDimensionSimpleStyleProperties(dotNetObject: any): any {
    return buildJsDimensionSimpleStylePropertiesGenerated(dotNetObject);
}
