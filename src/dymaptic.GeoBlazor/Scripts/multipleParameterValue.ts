import { buildDotNetMultipleParameterValueGenerated } from './multipleParameterValue.gb';
import { buildJsMultipleParameterValueGenerated } from './multipleParameterValue.gb';

export function buildDotNetMultipleParameterValue(jsObject: any): any {
    return buildDotNetMultipleParameterValueGenerated(jsObject);
}

export function buildJsMultipleParameterValue(dotNetObject: any): any {
    return buildJsMultipleParameterValueGenerated(dotNetObject);
}
