import { buildDotNetLengthDimensionResultGenerated } from './lengthDimensionResult.gb';
import { buildJsLengthDimensionResultGenerated } from './lengthDimensionResult.gb';

export function buildDotNetLengthDimensionResult(jsObject: any): any {
    return buildDotNetLengthDimensionResultGenerated(jsObject);
}

export function buildJsLengthDimensionResult(dotNetObject: any): any {
    return buildJsLengthDimensionResultGenerated(dotNetObject);
}
