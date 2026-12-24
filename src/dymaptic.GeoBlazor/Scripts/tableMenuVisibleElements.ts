import { buildDotNetTableMenuVisibleElementsGenerated } from './tableMenuVisibleElements.gb';
import { buildJsTableMenuVisibleElementsGenerated } from './tableMenuVisibleElements.gb';

export function buildDotNetTableMenuVisibleElements(jsObject: any): any {
    return buildDotNetTableMenuVisibleElementsGenerated(jsObject);
}

export function buildJsTableMenuVisibleElements(dotNetObject: any): any {
    return buildJsTableMenuVisibleElementsGenerated(dotNetObject);
}
