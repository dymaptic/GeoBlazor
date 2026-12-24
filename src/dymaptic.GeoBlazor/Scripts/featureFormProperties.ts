
export async function buildDotNetFeatureFormProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureFormPropertiesGenerated } = await import('./featureFormProperties.gb');
    return await buildDotNetFeatureFormPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureFormProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureFormPropertiesGenerated } = await import('./featureFormProperties.gb');
    return await buildJsFeatureFormPropertiesGenerated(dotNetObject, layerId, viewId);
}
