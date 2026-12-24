import { buildJsSizeRampStopGenerated } from './sizeRampStop.gb';
import { buildDotNetSizeRampStopGenerated } from './sizeRampStop.gb';

export function buildJsSizeRampStop(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSizeRampStopGenerated(dotNetObject, layerId, viewId);
}

export function buildDotNetSizeRampStop(jsObject: any): any {
    return buildDotNetSizeRampStopGenerated(jsObject);
}
