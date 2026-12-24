import { buildJsPortalQueryParamsGenerated } from './portalQueryParams.gb';
import { buildDotNetPortalQueryParamsGenerated } from './portalQueryParams.gb';

// override generated code in this file

export function buildJsPortalQueryParams(dotNetObject: any): any {
    return buildJsPortalQueryParamsGenerated(dotNetObject);
}

export function buildDotNetPortalQueryParams(jsObject: any): any {
    return buildDotNetPortalQueryParamsGenerated(jsObject);
}
