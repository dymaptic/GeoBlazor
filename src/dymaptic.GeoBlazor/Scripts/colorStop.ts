import { buildDotNetColorStopGenerated } from './colorStop.gb';
import { buildJsColorStopGenerated } from './colorStop.gb';

export function buildJsColorStop(dotNetObject: any): any {
    return buildJsColorStopGenerated(dotNetObject);
}     

export function buildDotNetColorStop(jsObject: any): any {
    return buildDotNetColorStopGenerated(jsObject);
}
