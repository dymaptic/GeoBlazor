
export async function buildDotNetHistogramProperties(jsObject: any): Promise<any> {
    const { buildDotNetHistogramPropertiesGenerated } = await import('./histogramProperties.gb');
    return await buildDotNetHistogramPropertiesGenerated(jsObject);
}

export async function buildJsHistogramProperties(dotNetObject: any): Promise<any> {
    const { buildJsHistogramPropertiesGenerated } = await import('./histogramProperties.gb');
    return await buildJsHistogramPropertiesGenerated(dotNetObject);
}
