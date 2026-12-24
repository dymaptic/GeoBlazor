import { buildJsDatePickerInputGenerated } from './datePickerInput.gb';
import { buildDotNetDatePickerInputGenerated } from './datePickerInput.gb';

export function buildDotNetDatePickerInput(jsObject: any): any {
    return buildDotNetDatePickerInputGenerated(jsObject);
}

export function buildJsDatePickerInput(dotNetObject: any): any {
    return buildJsDatePickerInputGenerated(dotNetObject);
}
