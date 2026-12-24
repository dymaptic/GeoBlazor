
export async function buildDotNetPCClassRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPCClassRendererParametersGenerated } = await import('./pCClassRendererParameters.gb');
    return await buildDotNetPCClassRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsPCClassRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPCClassRendererParametersGenerated } = await import('./pCClassRendererParameters.gb');
    return await buildJsPCClassRendererParametersGenerated(dotNetObject, layerId, viewId);
}
