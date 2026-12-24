
export async function buildDotNetFeatureLayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureLayerPropertiesGenerated } = await import('./featureLayerProperties.gb');
    return await buildDotNetFeatureLayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureLayerPropertiesGenerated } = await import('./featureLayerProperties.gb');
    return await buildJsFeatureLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
