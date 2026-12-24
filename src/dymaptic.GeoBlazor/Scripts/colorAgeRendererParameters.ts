
export async function buildDotNetColorAgeRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetColorAgeRendererParametersGenerated } = await import('./colorAgeRendererParameters.gb');
    return await buildDotNetColorAgeRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsColorAgeRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColorAgeRendererParametersGenerated } = await import('./colorAgeRendererParameters.gb');
    return await buildJsColorAgeRendererParametersGenerated(dotNetObject, layerId, viewId);
}
