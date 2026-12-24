import { buildDotNetGridControlVisibleElementsGenerated } from './gridControlVisibleElements.gb';
import { buildJsGridControlVisibleElementsGenerated } from './gridControlVisibleElements.gb';

export function buildDotNetGridControlVisibleElements(jsObject: any): any {
    return buildDotNetGridControlVisibleElementsGenerated(jsObject);
}

export function buildJsGridControlVisibleElements(dotNetObject: any): any {
    return buildJsGridControlVisibleElementsGenerated(dotNetObject);
}
