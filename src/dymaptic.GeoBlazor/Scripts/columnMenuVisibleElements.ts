import { buildDotNetColumnMenuVisibleElementsGenerated } from './columnMenuVisibleElements.gb';
import { buildJsColumnMenuVisibleElementsGenerated } from './columnMenuVisibleElements.gb';

export function buildDotNetColumnMenuVisibleElements(jsObject: any): any {
    return buildDotNetColumnMenuVisibleElementsGenerated(jsObject);
}

export function buildJsColumnMenuVisibleElements(dotNetObject: any): any {
    return buildJsColumnMenuVisibleElementsGenerated(dotNetObject);
}
