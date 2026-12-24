
export async function buildDotNetHistogramParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetHistogramParametersGenerated } = await import('./histogramParameters.gb');
    return await buildDotNetHistogramParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsHistogramParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHistogramParametersGenerated } = await import('./histogramParameters.gb');
    return await buildJsHistogramParametersGenerated(dotNetObject, layerId, viewId);
}
