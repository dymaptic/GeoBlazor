
export async function buildDotNetDimensionLayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDimensionLayerPropertiesGenerated } = await import('./dimensionLayerProperties.gb');
    return await buildDotNetDimensionLayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsDimensionLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDimensionLayerPropertiesGenerated } = await import('./dimensionLayerProperties.gb');
    return await buildJsDimensionLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
