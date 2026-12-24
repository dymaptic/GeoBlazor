
export async function buildDotNetFeatureLayerCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetFeatureLayerCapabilitiesGenerated } = await import('./featureLayerCapabilities.gb');
    return await buildDotNetFeatureLayerCapabilitiesGenerated(jsObject);
}

export async function buildJsFeatureLayerCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsFeatureLayerCapabilitiesGenerated } = await import('./featureLayerCapabilities.gb');
    return await buildJsFeatureLayerCapabilitiesGenerated(dotNetObject);
}
