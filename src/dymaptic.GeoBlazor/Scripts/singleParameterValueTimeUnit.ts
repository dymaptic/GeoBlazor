import { buildDotNetSingleParameterValueTimeUnitGenerated } from './singleParameterValueTimeUnit.gb';
import { buildJsSingleParameterValueTimeUnitGenerated } from './singleParameterValueTimeUnit.gb';

export function buildDotNetSingleParameterValueTimeUnit(jsObject: any): any {
    return buildDotNetSingleParameterValueTimeUnitGenerated(jsObject);
}

export function buildJsSingleParameterValueTimeUnit(dotNetObject: any): any {
    return buildJsSingleParameterValueTimeUnitGenerated(dotNetObject);
}
