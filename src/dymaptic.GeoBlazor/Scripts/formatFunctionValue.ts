import { buildDotNetFormatFunctionValueGenerated } from './formatFunctionValue.gb';
import { buildJsFormatFunctionValueGenerated } from './formatFunctionValue.gb';

export function buildDotNetFormatFunctionValue(jsObject: any): any {
    return buildDotNetFormatFunctionValueGenerated(jsObject);
}

export function buildJsFormatFunctionValue(dotNetObject: any): any {
    return buildJsFormatFunctionValueGenerated(dotNetObject);
}
