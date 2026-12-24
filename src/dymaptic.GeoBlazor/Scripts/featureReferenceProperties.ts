
export async function buildDotNetFeatureReferenceProperties(jsObject: any): Promise<any> {
    const { buildDotNetFeatureReferencePropertiesGenerated } = await import('./featureReferenceProperties.gb');
    return await buildDotNetFeatureReferencePropertiesGenerated(jsObject);
}

export async function buildJsFeatureReferenceProperties(dotNetObject: any): Promise<any> {
    const { buildJsFeatureReferencePropertiesGenerated } = await import('./featureReferenceProperties.gb');
    return await buildJsFeatureReferencePropertiesGenerated(dotNetObject);
}
