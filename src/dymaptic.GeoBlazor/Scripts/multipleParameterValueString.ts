import { buildDotNetMultipleParameterValueStringGenerated } from './multipleParameterValueString.gb';
import { buildJsMultipleParameterValueStringGenerated } from './multipleParameterValueString.gb';

export function buildDotNetMultipleParameterValueString(jsObject: any): any {
    return buildDotNetMultipleParameterValueStringGenerated(jsObject);
}

export function buildJsMultipleParameterValueString(dotNetObject: any): any {
    return buildJsMultipleParameterValueStringGenerated(dotNetObject);
}
