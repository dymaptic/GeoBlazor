
export async function buildDotNetFlowRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFlowRendererParametersGenerated } = await import('./flowRendererParameters.gb');
    return await buildDotNetFlowRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsFlowRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFlowRendererParametersGenerated } = await import('./flowRendererParameters.gb');
    return await buildJsFlowRendererParametersGenerated(dotNetObject, layerId, viewId);
}
