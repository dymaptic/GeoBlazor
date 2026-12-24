import { buildDotNetMultipleParameterValueDoubleGenerated } from './multipleParameterValueDouble.gb';
import { buildJsMultipleParameterValueDoubleGenerated } from './multipleParameterValueDouble.gb';

export function buildDotNetMultipleParameterValueDouble(jsObject: any): any {
    return buildDotNetMultipleParameterValueDoubleGenerated(jsObject);
}

export function buildJsMultipleParameterValueDouble(dotNetObject: any): any {
    return buildJsMultipleParameterValueDoubleGenerated(dotNetObject);
}
