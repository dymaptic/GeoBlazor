
export async function buildDotNetClusterRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClusterRendererParametersGenerated } = await import('./clusterRendererParameters.gb');
    return await buildDotNetClusterRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsClusterRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClusterRendererParametersGenerated } = await import('./clusterRendererParameters.gb');
    return await buildJsClusterRendererParametersGenerated(dotNetObject, layerId, viewId);
}
