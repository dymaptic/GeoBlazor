import { buildJsTextInputGenerated } from './textInput.gb';
import { buildDotNetTextInputGenerated } from './textInput.gb';

export function buildDotNetTextInput(jsObject: any): any {
    return buildDotNetTextInputGenerated(jsObject);
}

export function buildJsTextInput(dotNetObject: any): any {
    return buildJsTextInputGenerated(dotNetObject);
}
