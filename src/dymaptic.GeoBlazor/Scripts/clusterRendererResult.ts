
export async function buildDotNetClusterRendererResult(jsObject: any): Promise<any> {
    const { buildDotNetClusterRendererResultGenerated } = await import('./clusterRendererResult.gb');
    return await buildDotNetClusterRendererResultGenerated(jsObject);
}

export async function buildJsClusterRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClusterRendererResultGenerated } = await import('./clusterRendererResult.gb');
    return await buildJsClusterRendererResultGenerated(dotNetObject, layerId, viewId);
}
