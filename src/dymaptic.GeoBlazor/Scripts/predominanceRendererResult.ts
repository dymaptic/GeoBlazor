
export async function buildDotNetPredominanceRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPredominanceRendererResultGenerated } = await import('./predominanceRendererResult.gb');
    return await buildDotNetPredominanceRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsPredominanceRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPredominanceRendererResultGenerated } = await import('./predominanceRendererResult.gb');
    return await buildJsPredominanceRendererResultGenerated(dotNetObject, layerId, viewId);
}
