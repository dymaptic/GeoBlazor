import { buildDotNetSingleParameterValueLinearUnitGenerated } from './singleParameterValueLinearUnit.gb';
import { buildJsSingleParameterValueLinearUnitGenerated } from './singleParameterValueLinearUnit.gb';

export function buildDotNetSingleParameterValueLinearUnit(jsObject: any): any {
    return buildDotNetSingleParameterValueLinearUnitGenerated(jsObject);
}

export function buildJsSingleParameterValueLinearUnit(dotNetObject: any): any {
    return buildJsSingleParameterValueLinearUnitGenerated(dotNetObject);
}
