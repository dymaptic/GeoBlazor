import { buildDotNetInputFormatFunctionGenerated } from './inputFormatFunction.gb';
import { buildJsInputFormatFunctionGenerated } from './inputFormatFunction.gb';

export function buildDotNetInputFormatFunction(jsObject: any): any {
    return buildDotNetInputFormatFunctionGenerated(jsObject);
}

export function buildJsInputFormatFunction(dotNetObject: any): any {
    return buildJsInputFormatFunctionGenerated(dotNetObject);
}
