import { buildDotNetRadioButtonsInputGenerated } from './radioButtonsInput.gb';
import { buildJsRadioButtonsInputGenerated } from './radioButtonsInput.gb';

export function buildJsRadioButtonsInput(dotNetObject: any): any {
    return buildJsRadioButtonsInputGenerated(dotNetObject);
}

export function buildDotNetRadioButtonsInput(jsObject: any): any {
    return buildDotNetRadioButtonsInputGenerated(jsObject);
}
