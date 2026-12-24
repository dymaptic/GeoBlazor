
export async function buildDotNetTypeRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTypeRendererResultGenerated } = await import('./typeRendererResult.gb');
    return await buildDotNetTypeRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsTypeRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTypeRendererResultGenerated } = await import('./typeRendererResult.gb');
    return await buildJsTypeRendererResultGenerated(dotNetObject, layerId, viewId);
}
