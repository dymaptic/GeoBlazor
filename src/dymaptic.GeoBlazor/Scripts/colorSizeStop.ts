import { buildJsColorSizeStopGenerated } from './colorSizeStop.gb';
import { buildDotNetColorSizeStopGenerated } from './colorSizeStop.gb';

export function buildDotNetColorSizeStop(jsObject: any): any {
    return buildDotNetColorSizeStopGenerated(jsObject);
}

export function buildJsColorSizeStop(dotNetObject: any): any {
    return buildJsColorSizeStopGenerated(dotNetObject);
}
