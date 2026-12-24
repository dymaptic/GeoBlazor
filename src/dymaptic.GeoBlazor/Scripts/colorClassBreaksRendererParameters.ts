
export async function buildDotNetColorClassBreaksRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetColorClassBreaksRendererParametersGenerated } =
        await import('./colorClassBreaksRendererParameters.gb');
    return await buildDotNetColorClassBreaksRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsColorClassBreaksRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColorClassBreaksRendererParametersGenerated } =
        await import('./colorClassBreaksRendererParameters.gb');
    return await buildJsColorClassBreaksRendererParametersGenerated(dotNetObject, layerId, viewId);
}
