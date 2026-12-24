import { buildDotNetBreakpointsGenerated } from './breakpoints.gb';
import { buildJsBreakpointsGenerated } from './breakpoints.gb';

export function buildDotNetBreakpoints(jsObject: any): any {
    return buildDotNetBreakpointsGenerated(jsObject);
}

export function buildJsBreakpoints(dotNetObject: any): any {
    return buildJsBreakpointsGenerated(dotNetObject);
}
