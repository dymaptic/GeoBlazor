import { buildJsMultidimensionalSubsetGenerated } from './multidimensionalSubset.gb';
import { buildDotNetMultidimensionalSubsetGenerated } from './multidimensionalSubset.gb';

export function buildJsMultidimensionalSubset(dotNetObject: any): any {
    return buildJsMultidimensionalSubsetGenerated(dotNetObject);
}

export function buildDotNetMultidimensionalSubset(jsObject: any): any {
    return buildDotNetMultidimensionalSubsetGenerated(jsObject);
}
