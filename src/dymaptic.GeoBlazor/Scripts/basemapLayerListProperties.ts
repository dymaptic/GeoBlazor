
export async function buildDotNetBasemapLayerListProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBasemapLayerListPropertiesGenerated } = await import('./basemapLayerListProperties.gb');
    return await buildDotNetBasemapLayerListPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsBasemapLayerListProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapLayerListPropertiesGenerated } = await import('./basemapLayerListProperties.gb');
    return await buildJsBasemapLayerListPropertiesGenerated(dotNetObject, layerId, viewId);
}
