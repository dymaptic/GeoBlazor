
export async function buildDotNetFeatureTypeProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureTypePropertiesGenerated } = await import('./featureTypeProperties.gb');
    return await buildDotNetFeatureTypePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureTypeProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTypePropertiesGenerated } = await import('./featureTypeProperties.gb');
    return await buildJsFeatureTypePropertiesGenerated(dotNetObject, layerId, viewId);
}
