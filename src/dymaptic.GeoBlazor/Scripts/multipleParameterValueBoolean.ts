import { buildDotNetMultipleParameterValueBooleanGenerated } from './multipleParameterValueBoolean.gb';
import { buildJsMultipleParameterValueBooleanGenerated } from './multipleParameterValueBoolean.gb';

export function buildDotNetMultipleParameterValueBoolean(jsObject: any): any {
    return buildDotNetMultipleParameterValueBooleanGenerated(jsObject);
}

export function buildJsMultipleParameterValueBoolean(dotNetObject: any): any {
    return buildJsMultipleParameterValueBooleanGenerated(dotNetObject);
}
