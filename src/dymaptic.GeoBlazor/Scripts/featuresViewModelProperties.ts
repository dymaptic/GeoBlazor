
export async function buildDotNetFeaturesViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeaturesViewModelPropertiesGenerated } = await import('./featuresViewModelProperties.gb');
    return await buildDotNetFeaturesViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeaturesViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeaturesViewModelPropertiesGenerated } = await import('./featuresViewModelProperties.gb');
    return await buildJsFeaturesViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
