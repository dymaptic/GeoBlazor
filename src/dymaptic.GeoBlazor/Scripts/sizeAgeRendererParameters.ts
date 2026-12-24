
export async function buildDotNetSizeAgeRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSizeAgeRendererParametersGenerated } = await import('./sizeAgeRendererParameters.gb');
    return await buildDotNetSizeAgeRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsSizeAgeRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSizeAgeRendererParametersGenerated } = await import('./sizeAgeRendererParameters.gb');
    return await buildJsSizeAgeRendererParametersGenerated(dotNetObject, layerId, viewId);
}
