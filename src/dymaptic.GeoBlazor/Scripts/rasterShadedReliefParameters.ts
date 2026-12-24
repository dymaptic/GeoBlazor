
export async function buildDotNetRasterShadedReliefParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterShadedReliefParametersGenerated } = await import('./rasterShadedReliefParameters.gb');
    return await buildDotNetRasterShadedReliefParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterShadedReliefParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterShadedReliefParametersGenerated } = await import('./rasterShadedReliefParameters.gb');
    return await buildJsRasterShadedReliefParametersGenerated(dotNetObject, layerId, viewId);
}
