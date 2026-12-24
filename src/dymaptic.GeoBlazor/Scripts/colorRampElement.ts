import { buildJsColorRampElementGenerated } from './colorRampElement.gb';
import { buildDotNetColorRampElementGenerated } from './colorRampElement.gb';
export function buildJsColorRampElement(dotNetObject: any): any {
    return buildJsColorRampElementGenerated(dotNetObject);
}

export function buildDotNetColorRampElement(jsObject: any): any {
    return buildDotNetColorRampElementGenerated(jsObject);
}
