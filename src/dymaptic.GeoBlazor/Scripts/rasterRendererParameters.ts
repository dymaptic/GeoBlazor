
export async function buildDotNetRasterRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterRendererParametersGenerated } = await import('./rasterRendererParameters.gb');
    return await buildDotNetRasterRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterRendererParametersGenerated } = await import('./rasterRendererParameters.gb');
    return await buildJsRasterRendererParametersGenerated(dotNetObject, layerId, viewId);
}
