
export async function buildDotNetUnivariateColorSizeRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUnivariateColorSizeRendererParametersGenerated } =
        await import('./univariateColorSizeRendererParameters.gb');
    return await buildDotNetUnivariateColorSizeRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsUnivariateColorSizeRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUnivariateColorSizeRendererParametersGenerated } =
        await import('./univariateColorSizeRendererParameters.gb');
    return await buildJsUnivariateColorSizeRendererParametersGenerated(dotNetObject, layerId, viewId);
}
