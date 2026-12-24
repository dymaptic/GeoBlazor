import { buildDotNetLengthDimensionGenerated } from './lengthDimension.gb';
import { buildJsLengthDimensionGenerated } from './lengthDimension.gb';

export function buildDotNetLengthDimension(jsObject: any): any {
    return buildDotNetLengthDimensionGenerated(jsObject);
}

export function buildJsLengthDimension(dotNetObject: any): any {
    return buildJsLengthDimensionGenerated(dotNetObject);
}
