
export async function buildDotNetPCRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPCRendererParametersGenerated } = await import('./pCRendererParameters.gb');
    return await buildDotNetPCRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsPCRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPCRendererParametersGenerated } = await import('./pCRendererParameters.gb');
    return await buildJsPCRendererParametersGenerated(dotNetObject, layerId, viewId);
}
