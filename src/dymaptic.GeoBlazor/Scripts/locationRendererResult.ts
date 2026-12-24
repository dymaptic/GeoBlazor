export async function buildDotNetLocationRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocationRendererResultGenerated } = await import('./locationRendererResult.gb');
    return await buildDotNetLocationRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsLocationRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLocationRendererResultGenerated } = await import('./locationRendererResult.gb');
    return await buildJsLocationRendererResultGenerated(dotNetObject, layerId, viewId);
}
