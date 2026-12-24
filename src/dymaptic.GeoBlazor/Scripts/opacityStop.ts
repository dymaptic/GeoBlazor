import { buildDotNetOpacityStopGenerated } from './opacityStop.gb';
import { buildJsOpacityStopGenerated } from './opacityStop.gb';

export function buildJsOpacityStop(dotNetObject: any): any {
    return buildJsOpacityStopGenerated(dotNetObject);
}     

export function buildDotNetOpacityStop(jsObject: any): any {
    return buildDotNetOpacityStopGenerated(jsObject);
}
