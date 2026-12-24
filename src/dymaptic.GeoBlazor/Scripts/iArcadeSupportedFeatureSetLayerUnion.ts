
export async function buildDotNetIArcadeSupportedFeatureSetLayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIArcadeSupportedFeatureSetLayerUnionGenerated } =
        await import('./iArcadeSupportedFeatureSetLayerUnion.gb');
    return await buildDotNetIArcadeSupportedFeatureSetLayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIArcadeSupportedFeatureSetLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIArcadeSupportedFeatureSetLayerUnionGenerated } =
        await import('./iArcadeSupportedFeatureSetLayerUnion.gb');
    return await buildJsIArcadeSupportedFeatureSetLayerUnionGenerated(dotNetObject, layerId, viewId);
}
