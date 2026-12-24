import { buildDotNetXYBandPixelHighlightTargetGenerated } from './xYBandPixelHighlightTarget.gb';
import { buildJsXYBandPixelHighlightTargetGenerated } from './xYBandPixelHighlightTarget.gb';

export function buildDotNetXYBandPixelHighlightTarget(jsObject: any): any {
    return buildDotNetXYBandPixelHighlightTargetGenerated(jsObject);
}

export function buildJsXYBandPixelHighlightTarget(dotNetObject: any): any {
    return buildJsXYBandPixelHighlightTargetGenerated(dotNetObject);
}
