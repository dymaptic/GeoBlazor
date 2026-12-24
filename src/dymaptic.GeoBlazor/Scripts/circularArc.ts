import { buildDotNetCircularArcGenerated } from './circularArc.gb';
import { buildJsCircularArcGenerated } from './circularArc.gb';

export function buildDotNetCircularArc(jsObject: any): any {
    return buildDotNetCircularArcGenerated(jsObject);
}

export function buildJsCircularArc(dotNetObject: any): any {
    return buildJsCircularArcGenerated(dotNetObject);
}
