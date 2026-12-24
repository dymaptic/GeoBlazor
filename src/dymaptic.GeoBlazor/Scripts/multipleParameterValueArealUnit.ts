import { buildDotNetMultipleParameterValueArealUnitGenerated } from './multipleParameterValueArealUnit.gb';
import { buildJsMultipleParameterValueArealUnitGenerated } from './multipleParameterValueArealUnit.gb';

export function buildDotNetMultipleParameterValueArealUnit(jsObject: any): any {
    return buildDotNetMultipleParameterValueArealUnitGenerated(jsObject);
}

export function buildJsMultipleParameterValueArealUnit(dotNetObject: any): any {
    return buildJsMultipleParameterValueArealUnitGenerated(dotNetObject);
}
