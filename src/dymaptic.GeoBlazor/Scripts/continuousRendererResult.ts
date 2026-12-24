
export async function buildDotNetContinuousRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetContinuousRendererResultGenerated } = await import('./continuousRendererResult.gb');
    return await buildDotNetContinuousRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsContinuousRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsContinuousRendererResultGenerated } = await import('./continuousRendererResult.gb');
    return await buildJsContinuousRendererResultGenerated(dotNetObject, layerId, viewId);
}
