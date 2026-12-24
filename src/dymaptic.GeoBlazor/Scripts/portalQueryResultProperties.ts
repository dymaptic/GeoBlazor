import { buildDotNetPortalQueryResultPropertiesGenerated } from './portalQueryResultProperties.gb';
import { buildJsPortalQueryResultPropertiesGenerated } from './portalQueryResultProperties.gb';

export function buildDotNetPortalQueryResultProperties(jsObject: any): any {
    return buildDotNetPortalQueryResultPropertiesGenerated(jsObject);
}

export function buildJsPortalQueryResultProperties(dotNetObject: any): any {
    return buildJsPortalQueryResultPropertiesGenerated(dotNetObject);
}
