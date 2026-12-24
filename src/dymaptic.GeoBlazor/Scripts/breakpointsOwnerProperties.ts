import { buildDotNetBreakpointsOwnerPropertiesGenerated } from './breakpointsOwnerProperties.gb';
import { buildJsBreakpointsOwnerPropertiesGenerated } from './breakpointsOwnerProperties.gb';

export function buildDotNetBreakpointsOwnerProperties(jsObject: any): any {
    return buildDotNetBreakpointsOwnerPropertiesGenerated(jsObject);
}

export function buildJsBreakpointsOwnerProperties(dotNetObject: any): any {
    return buildJsBreakpointsOwnerPropertiesGenerated(dotNetObject);
}
