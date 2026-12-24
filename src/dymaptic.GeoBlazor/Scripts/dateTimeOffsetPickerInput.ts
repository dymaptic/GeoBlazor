import { buildJsDateTimeOffsetPickerInputGenerated } from './dateTimeOffsetPickerInput.gb';
import { buildDotNetDateTimeOffsetPickerInputGenerated } from './dateTimeOffsetPickerInput.gb';

export function buildDotNetDateTimeOffsetPickerInput(jsObject: any): any {
    return buildDotNetDateTimeOffsetPickerInputGenerated(jsObject);
}

export function buildJsDateTimeOffsetPickerInput(dotNetObject: any): any {
    return buildJsDateTimeOffsetPickerInputGenerated(dotNetObject);
}
