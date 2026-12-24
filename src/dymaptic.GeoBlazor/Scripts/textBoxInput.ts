import { buildJsTextBoxInputGenerated } from './textBoxInput.gb';
import { buildDotNetTextBoxInputGenerated } from './textBoxInput.gb';

export function buildDotNetTextBoxInput(jsObject: any): any {
    return buildDotNetTextBoxInputGenerated(jsObject);
}

export function buildJsTextBoxInput(dotNetObject: any): any {
    return buildJsTextBoxInputGenerated(dotNetObject);
}
