import { buildDotNetPortalExtentGenerated } from './portalExtent.gb';
import { buildJsPortalExtentGenerated } from './portalExtent.gb';

export function buildDotNetPortalExtent(jsObject: any): any {
    return buildDotNetPortalExtentGenerated(jsObject);
}

export function buildJsPortalExtent(dotNetObject: any): any {
    return buildJsPortalExtentGenerated(dotNetObject);
}
