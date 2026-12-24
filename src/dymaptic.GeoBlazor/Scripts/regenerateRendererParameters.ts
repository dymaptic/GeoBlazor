
export async function buildDotNetRegenerateRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRegenerateRendererParametersGenerated } = await import('./regenerateRendererParameters.gb');
    return await buildDotNetRegenerateRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRegenerateRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRegenerateRendererParametersGenerated } = await import('./regenerateRendererParameters.gb');
    return await buildJsRegenerateRendererParametersGenerated(dotNetObject, layerId, viewId);
}
