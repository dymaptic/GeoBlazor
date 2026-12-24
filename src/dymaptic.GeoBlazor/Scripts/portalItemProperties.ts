import { buildDotNetPortalItemPropertiesGenerated } from './portalItemProperties.gb';
import { buildJsPortalItemPropertiesGenerated } from './portalItemProperties.gb';

export function buildDotNetPortalItemProperties(jsObject: any): any {
    return buildDotNetPortalItemPropertiesGenerated(jsObject);
}

export function buildJsPortalItemProperties(dotNetObject: any): any {
    return buildJsPortalItemPropertiesGenerated(dotNetObject);
}
