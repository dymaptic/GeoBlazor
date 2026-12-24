import { buildJsTimePickerInputGenerated } from './timePickerInput.gb';
import { buildDotNetTimePickerInputGenerated } from './timePickerInput.gb';

export function buildDotNetTimePickerInput(jsObject: any): any {
    return buildDotNetTimePickerInputGenerated(jsObject);
}

export function buildJsTimePickerInput(dotNetObject: any): any {
    return buildJsTimePickerInputGenerated(dotNetObject);
}
