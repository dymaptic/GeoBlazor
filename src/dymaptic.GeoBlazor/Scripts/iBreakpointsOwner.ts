import { buildDotNetIBreakpointsOwnerGenerated } from './iBreakpointsOwner.gb';
import { buildJsIBreakpointsOwnerGenerated } from './iBreakpointsOwner.gb';

export function buildDotNetIBreakpointsOwner(jsObject: any): any {
    return buildDotNetIBreakpointsOwnerGenerated(jsObject);
}

export function buildJsIBreakpointsOwner(dotNetObject: any): any {
    return buildJsIBreakpointsOwnerGenerated(dotNetObject);
}
