export async function buildDotNetAgeRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAgeRendererResultGenerated } = await import('./ageRendererResult.gb');
    return await buildDotNetAgeRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsAgeRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAgeRendererResultGenerated } = await import('./ageRendererResult.gb');
    return await buildJsAgeRendererResultGenerated(dotNetObject, layerId, viewId);
}
