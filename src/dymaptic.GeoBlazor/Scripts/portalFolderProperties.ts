
export async function buildDotNetPortalFolderProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPortalFolderPropertiesGenerated } = await import('./portalFolderProperties.gb');
    return await buildDotNetPortalFolderPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsPortalFolderProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalFolderPropertiesGenerated } = await import('./portalFolderProperties.gb');
    return await buildJsPortalFolderPropertiesGenerated(dotNetObject, layerId, viewId);
}
