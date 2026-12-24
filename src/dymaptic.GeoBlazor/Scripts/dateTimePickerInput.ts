import { buildJsDateTimePickerInputGenerated } from './dateTimePickerInput.gb';
import { buildDotNetDateTimePickerInputGenerated } from './dateTimePickerInput.gb';

export function buildDotNetDateTimePickerInput(jsObject: any): any {
    return buildDotNetDateTimePickerInputGenerated(jsObject);
}

export function buildJsDateTimePickerInput(dotNetObject: any): any {
    return buildJsDateTimePickerInputGenerated(dotNetObject);
}
