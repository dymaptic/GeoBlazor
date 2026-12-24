import { buildDotNetDimensionSimpleStyleGenerated } from './dimensionSimpleStyle.gb';
import { buildJsDimensionSimpleStyleGenerated } from './dimensionSimpleStyle.gb';

export function buildDotNetDimensionSimpleStyle(jsObject: any): any {
    return buildDotNetDimensionSimpleStyleGenerated(jsObject);
}

export function buildJsDimensionSimpleStyle(dotNetObject: any): any {
    return buildJsDimensionSimpleStyleGenerated(dotNetObject);
}
