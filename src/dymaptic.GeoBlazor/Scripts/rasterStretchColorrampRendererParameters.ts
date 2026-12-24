
export async function buildDotNetRasterStretchColorrampRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterStretchColorrampRendererParametersGenerated } =
        await import('./rasterStretchColorrampRendererParameters.gb');
    return await buildDotNetRasterStretchColorrampRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterStretchColorrampRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterStretchColorrampRendererParametersGenerated } =
        await import('./rasterStretchColorrampRendererParameters.gb');
    return await buildJsRasterStretchColorrampRendererParametersGenerated(dotNetObject, layerId, viewId);
}
