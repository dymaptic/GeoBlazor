
export async function buildDotNetFeatureServiceResourcesBundle(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureServiceResourcesBundleGenerated } = await import('./featureServiceResourcesBundle.gb');
    return await buildDotNetFeatureServiceResourcesBundleGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureServiceResourcesBundle(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureServiceResourcesBundleGenerated } = await import('./featureServiceResourcesBundle.gb');
    return await buildJsFeatureServiceResourcesBundleGenerated(dotNetObject, layerId, viewId);
}
