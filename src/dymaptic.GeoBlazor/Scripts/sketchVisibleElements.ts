import { buildJsSketchVisibleElementsGenerated } from './sketchVisibleElements.gb';
import { buildDotNetSketchVisibleElementsGenerated } from './sketchVisibleElements.gb';

export function buildDotNetSketchVisibleElements(jsObject: any): any {
    return buildDotNetSketchVisibleElementsGenerated(jsObject);
}

export function buildJsSketchVisibleElements(dotNetObject: any): any {
    return buildJsSketchVisibleElementsGenerated(dotNetObject);
}
