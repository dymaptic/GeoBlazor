import { buildJsDirectionalPadVisibleElementsGenerated } from './directionalPadVisibleElements.gb';
import { buildDotNetDirectionalPadVisibleElementsGenerated } from './directionalPadVisibleElements.gb';

export function buildDotNetDirectionalPadVisibleElements(jsObject: any): any {
    return buildDotNetDirectionalPadVisibleElementsGenerated(jsObject);
}

export function buildJsDirectionalPadVisibleElements(dotNetObject: any): any {
    return buildJsDirectionalPadVisibleElementsGenerated(dotNetObject);
}
