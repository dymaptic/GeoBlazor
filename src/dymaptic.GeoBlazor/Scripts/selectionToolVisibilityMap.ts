import { buildDotNetSelectionToolVisibilityMapGenerated } from './selectionToolVisibilityMap.gb';
import { buildJsSelectionToolVisibilityMapGenerated } from './selectionToolVisibilityMap.gb';

export function buildDotNetSelectionToolVisibilityMap(jsObject: any): any {
    return buildDotNetSelectionToolVisibilityMapGenerated(jsObject);
}

export function buildJsSelectionToolVisibilityMap(dotNetObject: any): any {
    return buildJsSelectionToolVisibilityMapGenerated(dotNetObject);
}
