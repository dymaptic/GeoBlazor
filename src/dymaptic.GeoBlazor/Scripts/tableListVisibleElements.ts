import { buildDotNetTableListVisibleElementsGenerated } from './tableListVisibleElements.gb';
import { buildJsTableListVisibleElementsGenerated } from './tableListVisibleElements.gb';

export function buildJsTableListVisibleElements(dotNetObject: any): any {
    return buildJsTableListVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetTableListVisibleElements(jsObject: any): any {
    return buildDotNetTableListVisibleElementsGenerated(jsObject);
}
