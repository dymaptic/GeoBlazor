import { buildJsTextElementGenerated } from './textElement.gb';
import { buildDotNetTextElementGenerated } from './textElement.gb';

export function buildDotNetTextElement(jsObject: any): any {
    return buildDotNetTextElementGenerated(jsObject);
}

export function buildJsTextElement(dotNetObject: any): any {
    return buildJsTextElementGenerated(dotNetObject);
}
