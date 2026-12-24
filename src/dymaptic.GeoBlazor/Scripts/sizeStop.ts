import { buildJsSizeStopGenerated } from './sizeStop.gb';
import { buildDotNetSizeStopGenerated } from './sizeStop.gb';
export function buildJsSizeStop(dotNetObject: any): any {
    return buildJsSizeStopGenerated(dotNetObject);
}     

export function buildDotNetSizeStop(jsObject: any): any {
    return buildDotNetSizeStopGenerated(jsObject);
}
