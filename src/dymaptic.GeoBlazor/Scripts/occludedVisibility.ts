import { buildDotNetOccludedVisibilityGenerated } from './occludedVisibility.gb';
import { buildJsOccludedVisibilityGenerated } from './occludedVisibility.gb';

export function buildDotNetOccludedVisibility(jsObject: any): any {
    return buildDotNetOccludedVisibilityGenerated(jsObject);
}

export function buildJsOccludedVisibility(dotNetObject: any): any {
    return buildJsOccludedVisibilityGenerated(dotNetObject);
}
