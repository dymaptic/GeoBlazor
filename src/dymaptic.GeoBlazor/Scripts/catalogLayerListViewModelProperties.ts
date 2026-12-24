
export async function buildDotNetCatalogLayerListViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogLayerListViewModelPropertiesGenerated } =
        await import('./catalogLayerListViewModelProperties.gb');
    return await buildDotNetCatalogLayerListViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogLayerListViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogLayerListViewModelPropertiesGenerated } =
        await import('./catalogLayerListViewModelProperties.gb');
    return await buildJsCatalogLayerListViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
