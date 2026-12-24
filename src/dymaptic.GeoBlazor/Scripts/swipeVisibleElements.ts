import { buildDotNetSwipeVisibleElementsGenerated } from './swipeVisibleElements.gb';
import { buildJsSwipeVisibleElementsGenerated } from './swipeVisibleElements.gb';

export function buildJsSwipeVisibleElements(dotNetObject: any): any {
    return buildJsSwipeVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetSwipeVisibleElements(jsObject: any): any {
    return buildDotNetSwipeVisibleElementsGenerated(jsObject);
}
