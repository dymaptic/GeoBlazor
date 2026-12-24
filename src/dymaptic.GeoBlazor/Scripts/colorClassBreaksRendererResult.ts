
export async function buildDotNetColorClassBreaksRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetColorClassBreaksRendererResultGenerated } = await import('./colorClassBreaksRendererResult.gb');
    return await buildDotNetColorClassBreaksRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsColorClassBreaksRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColorClassBreaksRendererResultGenerated } = await import('./colorClassBreaksRendererResult.gb');
    return await buildJsColorClassBreaksRendererResultGenerated(dotNetObject, layerId, viewId);
}
