
export async function buildDotNetTypeRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTypeRendererParametersGenerated } = await import('./typeRendererParameters.gb');
    return await buildDotNetTypeRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsTypeRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTypeRendererParametersGenerated } = await import('./typeRendererParameters.gb');
    return await buildJsTypeRendererParametersGenerated(dotNetObject, layerId, viewId);
}
