
export async function buildDotNetLayerListProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerListPropertiesGenerated } = await import('./layerListProperties.gb');
    return await buildDotNetLayerListPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerListProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerListPropertiesGenerated } = await import('./layerListProperties.gb');
    return await buildJsLayerListPropertiesGenerated(dotNetObject, layerId, viewId);
}
