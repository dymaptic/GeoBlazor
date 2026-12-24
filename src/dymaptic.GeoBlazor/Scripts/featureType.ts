// override generated code in this file

export async function buildDotNetFeatureType(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureTypeGenerated } = await import('./featureType.gb');
    return await buildDotNetFeatureTypeGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureType(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTypeGenerated } = await import('./featureType.gb');
    return await buildJsFeatureTypeGenerated(dotNetObject, layerId, viewId);
}
