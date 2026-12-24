
export async function buildDotNetPortalUserProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPortalUserPropertiesGenerated } = await import('./portalUserProperties.gb');
    return await buildDotNetPortalUserPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsPortalUserProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalUserPropertiesGenerated } = await import('./portalUserProperties.gb');
    return await buildJsPortalUserPropertiesGenerated(dotNetObject, layerId, viewId);
}
