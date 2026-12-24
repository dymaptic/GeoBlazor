export async function buildJsRasterPresetRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterPresetRendererGenerated } = await import('./rasterPresetRenderer.gb');
    return await buildJsRasterPresetRendererGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetRasterPresetRenderer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterPresetRendererGenerated } = await import('./rasterPresetRenderer.gb');
    return await buildDotNetRasterPresetRendererGenerated(jsObject, layerId, viewId);
}
