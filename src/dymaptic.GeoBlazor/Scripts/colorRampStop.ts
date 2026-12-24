import { buildDotNetColorRampStopGenerated } from './colorRampStop.gb';
import { buildJsColorRampStopGenerated } from './colorRampStop.gb';

export function buildJsColorRampStop(dotNetObject: any): any {
    return buildJsColorRampStopGenerated(dotNetObject);
}

export function buildDotNetColorRampStop(jsObject: any): any {
    return buildDotNetColorRampStopGenerated(jsObject);
}
