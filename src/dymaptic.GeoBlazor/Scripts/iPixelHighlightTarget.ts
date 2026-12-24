import { buildDotNetIPixelHighlightTargetGenerated } from './iPixelHighlightTarget.gb';
import { buildJsIPixelHighlightTargetGenerated } from './iPixelHighlightTarget.gb';

export function buildDotNetIPixelHighlightTarget(jsObject: any): any {
    return buildDotNetIPixelHighlightTargetGenerated(jsObject);
}

export function buildJsIPixelHighlightTarget(dotNetObject: any): any {
    return buildJsIPixelHighlightTargetGenerated(dotNetObject);
}
