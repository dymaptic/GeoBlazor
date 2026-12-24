import { buildDotNetMultipleParameterValueFieldGenerated } from './multipleParameterValueField.gb';
import { buildJsMultipleParameterValueFieldGenerated } from './multipleParameterValueField.gb';

export function buildDotNetMultipleParameterValueField(jsObject: any): any {
    return buildDotNetMultipleParameterValueFieldGenerated(jsObject);
}

export function buildJsMultipleParameterValueField(dotNetObject: any): any {
    return buildJsMultipleParameterValueFieldGenerated(dotNetObject);
}
