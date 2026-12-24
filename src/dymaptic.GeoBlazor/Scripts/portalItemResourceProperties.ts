
export async function buildDotNetPortalItemResourceProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPortalItemResourcePropertiesGenerated } = await import('./portalItemResourceProperties.gb');
    return await buildDotNetPortalItemResourcePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsPortalItemResourceProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalItemResourcePropertiesGenerated } = await import('./portalItemResourceProperties.gb');
    return await buildJsPortalItemResourcePropertiesGenerated(dotNetObject, layerId, viewId);
}
