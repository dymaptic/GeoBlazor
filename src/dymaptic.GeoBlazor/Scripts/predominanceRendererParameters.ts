
export async function buildDotNetPredominanceRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPredominanceRendererParametersGenerated } = await import('./predominanceRendererParameters.gb');
    return await buildDotNetPredominanceRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsPredominanceRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPredominanceRendererParametersGenerated } = await import('./predominanceRendererParameters.gb');
    return await buildJsPredominanceRendererParametersGenerated(dotNetObject, layerId, viewId);
}
