import { buildDotNetMultipleParameterValueTimeUnitGenerated } from './multipleParameterValueTimeUnit.gb';
import { buildJsMultipleParameterValueTimeUnitGenerated } from './multipleParameterValueTimeUnit.gb';

export function buildDotNetMultipleParameterValueTimeUnit(jsObject: any): any {
    return buildDotNetMultipleParameterValueTimeUnitGenerated(jsObject);
}

export function buildJsMultipleParameterValueTimeUnit(dotNetObject: any): any {
    return buildJsMultipleParameterValueTimeUnitGenerated(dotNetObject);
}
