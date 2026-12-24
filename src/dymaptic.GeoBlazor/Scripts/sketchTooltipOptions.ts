import { buildDotNetSketchTooltipOptionsGenerated } from './sketchTooltipOptions.gb';
import { buildJsSketchTooltipOptionsGenerated } from './sketchTooltipOptions.gb';

export function buildDotNetSketchTooltipOptions(jsObject: any): any {
    return buildDotNetSketchTooltipOptionsGenerated(jsObject);
}

export function buildJsSketchTooltipOptions(dotNetObject: any): any {
    return buildJsSketchTooltipOptionsGenerated(dotNetObject);
}
