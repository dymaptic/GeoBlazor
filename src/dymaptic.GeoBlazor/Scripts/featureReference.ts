export async function buildDotNetFeatureReference(jsObject: any): Promise<any> {
    const { buildDotNetFeatureReferenceGenerated } = await import('./featureReference.gb');
    return await buildDotNetFeatureReferenceGenerated(jsObject);
}

export async function buildJsFeatureReference(dotNetObject: any): Promise<any> {
    const { buildJsFeatureReferenceGenerated } = await import('./featureReference.gb');
    return await buildJsFeatureReferenceGenerated(dotNetObject);
}
