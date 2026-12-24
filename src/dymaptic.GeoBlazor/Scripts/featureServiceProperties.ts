
export async function buildDotNetFeatureServiceProperties(jsObject: any): Promise<any> {
    const { buildDotNetFeatureServicePropertiesGenerated } = await import('./featureServiceProperties.gb');
    return await buildDotNetFeatureServicePropertiesGenerated(jsObject);
}

export async function buildJsFeatureServiceProperties(dotNetObject: any): Promise<any> {
    const { buildJsFeatureServicePropertiesGenerated } = await import('./featureServiceProperties.gb');
    return await buildJsFeatureServicePropertiesGenerated(dotNetObject);
}
