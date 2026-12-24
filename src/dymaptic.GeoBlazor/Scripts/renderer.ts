// override generated code in this file

export async function buildJsRenderer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsRendererGenerated } = await import('./renderer.gb');
    return await buildJsRendererGenerated(dotNetObject, layerId, viewId);
}
export async function buildDotNetRenderer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetRendererGenerated } = await import('./renderer.gb');
    return await buildDotNetRendererGenerated(jsObject, layerId, viewId);
}
