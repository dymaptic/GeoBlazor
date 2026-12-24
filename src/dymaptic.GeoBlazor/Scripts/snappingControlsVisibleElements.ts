import { buildDotNetSnappingControlsVisibleElementsGenerated } from './snappingControlsVisibleElements.gb';
import { buildJsSnappingControlsVisibleElementsGenerated } from './snappingControlsVisibleElements.gb';

export function buildDotNetSnappingControlsVisibleElements(jsObject: any): any {
    return buildDotNetSnappingControlsVisibleElementsGenerated(jsObject);
}

export function buildJsSnappingControlsVisibleElements(dotNetObject: any): any {
    return buildJsSnappingControlsVisibleElementsGenerated(dotNetObject);
}
