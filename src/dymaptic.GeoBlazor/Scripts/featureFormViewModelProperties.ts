
export async function buildDotNetFeatureFormViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureFormViewModelPropertiesGenerated } = await import('./featureFormViewModelProperties.gb');
    return await buildDotNetFeatureFormViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureFormViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureFormViewModelPropertiesGenerated } = await import('./featureFormViewModelProperties.gb');
    return await buildJsFeatureFormViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
