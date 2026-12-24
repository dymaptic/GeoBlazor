import { buildDotNetPortalBasemapsSourcePropertiesGenerated } from './portalBasemapsSourceProperties.gb';

export function buildDotNetPortalBasemapsSourceProperties(jsObject: any): any {
    return buildDotNetPortalBasemapsSourcePropertiesGenerated(jsObject);
}

export async function buildJsPortalBasemapsSourceProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalBasemapsSourcePropertiesGenerated } = await import('./portalBasemapsSourceProperties.gb');
    return await buildJsPortalBasemapsSourcePropertiesGenerated(dotNetObject, layerId, viewId);
}
