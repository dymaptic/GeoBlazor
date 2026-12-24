
export async function buildDotNetSizeClassBreaksRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSizeClassBreaksRendererResultGenerated } = await import('./sizeClassBreaksRendererResult.gb');
    return await buildDotNetSizeClassBreaksRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsSizeClassBreaksRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSizeClassBreaksRendererResultGenerated } = await import('./sizeClassBreaksRendererResult.gb');
    return await buildJsSizeClassBreaksRendererResultGenerated(dotNetObject, layerId, viewId);
}
