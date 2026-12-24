
export async function buildDotNetRasterClassBreaksRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterClassBreaksRendererParametersGenerated } =
        await import('./rasterClassBreaksRendererParameters.gb');
    return await buildDotNetRasterClassBreaksRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterClassBreaksRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterClassBreaksRendererParametersGenerated } =
        await import('./rasterClassBreaksRendererParameters.gb');
    return await buildJsRasterClassBreaksRendererParametersGenerated(dotNetObject, layerId, viewId);
}
