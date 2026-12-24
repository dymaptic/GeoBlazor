import { buildDotNetFieldValueFormatFunctionValueGenerated } from './fieldValueFormatFunctionValue.gb';
import { buildJsFieldValueFormatFunctionValueGenerated } from './fieldValueFormatFunctionValue.gb';

export function buildDotNetFieldValueFormatFunctionValue(jsObject: any): any {
    return buildDotNetFieldValueFormatFunctionValueGenerated(jsObject);
}

export function buildJsFieldValueFormatFunctionValue(dotNetObject: any): any {
    return buildJsFieldValueFormatFunctionValueGenerated(dotNetObject);
}
