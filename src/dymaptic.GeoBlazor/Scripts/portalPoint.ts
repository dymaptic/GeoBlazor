import { buildDotNetPortalPointGenerated } from './portalPoint.gb';
import { buildJsPortalPointGenerated } from './portalPoint.gb';

export function buildDotNetPortalPoint(jsObject: any): any {
    return buildDotNetPortalPointGenerated(jsObject);
}

export function buildJsPortalPoint(dotNetObject: any): any {
    return buildJsPortalPointGenerated(dotNetObject);
}
