import { buildDotNetMultipleParameterValueLinearUnitGenerated } from './multipleParameterValueLinearUnit.gb';
import { buildJsMultipleParameterValueLinearUnitGenerated } from './multipleParameterValueLinearUnit.gb';

export function buildDotNetMultipleParameterValueLinearUnit(jsObject: any): any {
    return buildDotNetMultipleParameterValueLinearUnitGenerated(jsObject);
}

export function buildJsMultipleParameterValueLinearUnit(dotNetObject: any): any {
    return buildJsMultipleParameterValueLinearUnitGenerated(dotNetObject);
}
