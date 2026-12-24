
export async function buildDotNetPortalGroupProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPortalGroupPropertiesGenerated } = await import('./portalGroupProperties.gb');
    return await buildDotNetPortalGroupPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsPortalGroupProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalGroupPropertiesGenerated } = await import('./portalGroupProperties.gb');
    return await buildJsPortalGroupPropertiesGenerated(dotNetObject, layerId, viewId);
}
