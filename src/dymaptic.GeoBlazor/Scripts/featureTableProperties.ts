
export async function buildDotNetFeatureTableProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureTablePropertiesGenerated } = await import('./featureTableProperties.gb');
    return await buildDotNetFeatureTablePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureTableProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTablePropertiesGenerated } = await import('./featureTableProperties.gb');
    return await buildJsFeatureTablePropertiesGenerated(dotNetObject, layerId, viewId);
}
