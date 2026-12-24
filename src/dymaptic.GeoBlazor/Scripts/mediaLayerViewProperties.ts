
export async function buildDotNetMediaLayerViewProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMediaLayerViewPropertiesGenerated } = await import('./mediaLayerViewProperties.gb');
    return await buildDotNetMediaLayerViewPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsMediaLayerViewProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMediaLayerViewPropertiesGenerated } = await import('./mediaLayerViewProperties.gb');
    return await buildJsMediaLayerViewPropertiesGenerated(dotNetObject, layerId, viewId);
}
