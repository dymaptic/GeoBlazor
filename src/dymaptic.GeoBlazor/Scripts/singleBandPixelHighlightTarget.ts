import { buildDotNetSingleBandPixelHighlightTargetGenerated } from './singleBandPixelHighlightTarget.gb';
import { buildJsSingleBandPixelHighlightTargetGenerated } from './singleBandPixelHighlightTarget.gb';

export function buildDotNetSingleBandPixelHighlightTarget(jsObject: any): any {
    return buildDotNetSingleBandPixelHighlightTargetGenerated(jsObject);
}

export function buildJsSingleBandPixelHighlightTarget(dotNetObject: any): any {
    return buildJsSingleBandPixelHighlightTargetGenerated(dotNetObject);
}
