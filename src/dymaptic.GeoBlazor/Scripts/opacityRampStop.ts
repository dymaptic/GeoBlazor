import { buildDotNetOpacityRampStopGenerated } from './opacityRampStop.gb';
import { buildJsOpacityRampStopGenerated } from './opacityRampStop.gb';

export function buildJsOpacityRampStop(dotNetObject: any): any {
    return buildJsOpacityRampStopGenerated(dotNetObject);
}     

export function buildDotNetOpacityRampStop(jsObject: any): any {
    return buildDotNetOpacityRampStopGenerated(jsObject);
}
