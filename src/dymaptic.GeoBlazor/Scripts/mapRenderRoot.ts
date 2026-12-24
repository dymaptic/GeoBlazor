export async function buildDotNetMapRenderRoot(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMapRenderRootGenerated } = await import('./mapRenderRoot.gb');
    return await buildDotNetMapRenderRootGenerated(jsObject, layerId, viewId);
}

export async function buildJsMapRenderRoot(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMapRenderRootGenerated } = await import('./mapRenderRoot.gb');
    return await buildJsMapRenderRootGenerated(dotNetObject, layerId, viewId);
}
