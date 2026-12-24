
export async function buildDotNetPCContinuousRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPCContinuousRendererParametersGenerated } = await import('./pCContinuousRendererParameters.gb');
    return await buildDotNetPCContinuousRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsPCContinuousRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPCContinuousRendererParametersGenerated } = await import('./pCContinuousRendererParameters.gb');
    return await buildJsPCContinuousRendererParametersGenerated(dotNetObject, layerId, viewId);
}
