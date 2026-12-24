import { buildJsPortalQueryResultGenerated } from './portalQueryResult.gb';
import { buildDotNetPortalQueryResultGenerated } from './portalQueryResult.gb';

export function buildJsPortalQueryResult(dotNetObject: any): any {
    return buildJsPortalQueryResultGenerated(dotNetObject);
}

export function buildDotNetPortalQueryResult(jsObject: any): any {
    return buildDotNetPortalQueryResultGenerated(jsObject);
}
