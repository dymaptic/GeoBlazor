import { buildJsSelectionFilterGenerated } from './selectionFilter.gb';
import { buildDotNetSelectionFilterGenerated } from './selectionFilter.gb';

export function buildDotNetSelectionFilter(jsObject: any): any {
    return buildDotNetSelectionFilterGenerated(jsObject);
}

export function buildJsSelectionFilter(dotNetObject: any): any {
    return buildJsSelectionFilterGenerated(dotNetObject);
}
