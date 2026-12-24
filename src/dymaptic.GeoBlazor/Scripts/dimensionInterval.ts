import { buildDotNetDimensionIntervalGenerated } from './dimensionInterval.gb';
import { buildJsDimensionIntervalGenerated } from './dimensionInterval.gb';

export function buildDotNetDimensionInterval(jsObject: any): any {
    return buildDotNetDimensionIntervalGenerated(jsObject);
}

export function buildJsDimensionInterval(dotNetObject: any): any {
    return buildJsDimensionIntervalGenerated(dotNetObject);
}
