
export async function buildDotNetSizeClassBreaksRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSizeClassBreaksRendererParametersGenerated } =
        await import('./sizeClassBreaksRendererParameters.gb');
    return await buildDotNetSizeClassBreaksRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsSizeClassBreaksRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSizeClassBreaksRendererParametersGenerated } =
        await import('./sizeClassBreaksRendererParameters.gb');
    return await buildJsSizeClassBreaksRendererParametersGenerated(dotNetObject, layerId, viewId);
}
