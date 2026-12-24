
export async function buildDotNetFeatureTableViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureTableViewModelPropertiesGenerated } =
        await import('./featureTableViewModelProperties.gb');
    return await buildDotNetFeatureTableViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureTableViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTableViewModelPropertiesGenerated } = await import('./featureTableViewModelProperties.gb');
    return await buildJsFeatureTableViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
