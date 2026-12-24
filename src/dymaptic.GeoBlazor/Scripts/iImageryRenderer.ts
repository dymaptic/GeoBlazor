export async function buildDotNetIImageryRenderer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIImageryRendererGenerated } = await import('./iImageryRenderer.gb');
    return await buildDotNetIImageryRendererGenerated(jsObject, layerId, viewId);
}

export async function buildJsIImageryRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIImageryRendererGenerated } = await import('./iImageryRenderer.gb');
    return await buildJsIImageryRendererGenerated(dotNetObject, layerId, viewId);
}
