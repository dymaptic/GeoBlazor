export async function buildDotNetFeatureFenceParameters(jsObject: any): Promise<any> {
    const { buildDotNetFeatureFenceParametersGenerated } = await import('./featureFenceParameters.gb');
    return await buildDotNetFeatureFenceParametersGenerated(jsObject);
}

export async function buildJsFeatureFenceParameters(dotNetObject: any): Promise<any> {
    const { buildJsFeatureFenceParametersGenerated } = await import('./featureFenceParameters.gb');
    return await buildJsFeatureFenceParametersGenerated(dotNetObject);
}
