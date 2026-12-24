
export async function buildDotNetGroupLayerViewProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupLayerViewPropertiesGenerated } = await import('./groupLayerViewProperties.gb');
    return await buildDotNetGroupLayerViewPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupLayerViewProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupLayerViewPropertiesGenerated } = await import('./groupLayerViewProperties.gb');
    return await buildJsGroupLayerViewPropertiesGenerated(dotNetObject, layerId, viewId);
}
