import { buildDotNetSketchTooltipVisibleElementsGenerated } from './sketchTooltipVisibleElements.gb';
import { buildJsSketchTooltipVisibleElementsGenerated } from './sketchTooltipVisibleElements.gb';

export function buildDotNetSketchTooltipVisibleElements(jsObject: any): any {
    return buildDotNetSketchTooltipVisibleElementsGenerated(jsObject);
}

export function buildJsSketchTooltipVisibleElements(dotNetObject: any): any {
    return buildJsSketchTooltipVisibleElementsGenerated(dotNetObject);
}
