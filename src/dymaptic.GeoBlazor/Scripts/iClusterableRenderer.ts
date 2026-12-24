
export async function buildDotNetIClusterableRenderer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIClusterableRendererGenerated } = await import('./iClusterableRenderer.gb');
    return await buildDotNetIClusterableRendererGenerated(jsObject, layerId, viewId);
}

export async function buildJsIClusterableRenderer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIClusterableRendererGenerated } = await import('./iClusterableRenderer.gb');
    return await buildJsIClusterableRendererGenerated(dotNetObject, layerId, viewId);
}
