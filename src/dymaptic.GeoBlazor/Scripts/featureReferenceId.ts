
export async function buildDotNetFeatureReferenceId(jsObject: any): Promise<any> {
    const { buildDotNetFeatureReferenceIdGenerated } = await import('./featureReferenceId.gb');
    return await buildDotNetFeatureReferenceIdGenerated(jsObject);
}

export async function buildJsFeatureReferenceId(dotNetObject: any): Promise<any> {
    const { buildJsFeatureReferenceIdGenerated } = await import('./featureReferenceId.gb');
    return await buildJsFeatureReferenceIdGenerated(dotNetObject);
}
