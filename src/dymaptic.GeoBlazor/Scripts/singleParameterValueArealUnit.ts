import { buildDotNetSingleParameterValueArealUnitGenerated } from './singleParameterValueArealUnit.gb';
import { buildJsSingleParameterValueArealUnitGenerated } from './singleParameterValueArealUnit.gb';

export function buildDotNetSingleParameterValueArealUnit(jsObject: any): any {
    return buildDotNetSingleParameterValueArealUnitGenerated(jsObject);
}

export function buildJsSingleParameterValueArealUnit(dotNetObject: any): any {
    return buildJsSingleParameterValueArealUnitGenerated(dotNetObject);
}
