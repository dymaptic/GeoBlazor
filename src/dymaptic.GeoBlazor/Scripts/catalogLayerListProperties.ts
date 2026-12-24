
export async function buildDotNetCatalogLayerListProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogLayerListPropertiesGenerated } = await import('./catalogLayerListProperties.gb');
    return await buildDotNetCatalogLayerListPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogLayerListProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogLayerListPropertiesGenerated } = await import('./catalogLayerListProperties.gb');
    return await buildJsCatalogLayerListPropertiesGenerated(dotNetObject, layerId, viewId);
}
