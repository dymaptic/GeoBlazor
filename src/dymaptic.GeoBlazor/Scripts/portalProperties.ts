export async function buildJsPortalProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalPropertiesGenerated } = await import('./portalProperties.gb');
    return await buildJsPortalPropertiesGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetPortalProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPortalPropertiesGenerated } = await import('./portalProperties.gb');
    return await buildDotNetPortalPropertiesGenerated(jsObject, layerId, viewId);
}
