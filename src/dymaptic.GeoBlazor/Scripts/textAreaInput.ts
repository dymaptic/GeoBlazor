import { buildJsTextAreaInputGenerated } from './textAreaInput.gb';
import { buildDotNetTextAreaInputGenerated } from './textAreaInput.gb';

export function buildDotNetTextAreaInput(jsObject: any): any {
    return buildDotNetTextAreaInputGenerated(jsObject);
}

export function buildJsTextAreaInput(dotNetObject: any): any {
    return buildJsTextAreaInputGenerated(dotNetObject);
}
