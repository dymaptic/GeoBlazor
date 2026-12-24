
export async function buildDotNetColorContinuousRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetColorContinuousRendererParametersGenerated } =
        await import('./colorContinuousRendererParameters.gb');
    return await buildDotNetColorContinuousRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsColorContinuousRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColorContinuousRendererParametersGenerated } =
        await import('./colorContinuousRendererParameters.gb');
    return await buildJsColorContinuousRendererParametersGenerated(dotNetObject, layerId, viewId);
}
