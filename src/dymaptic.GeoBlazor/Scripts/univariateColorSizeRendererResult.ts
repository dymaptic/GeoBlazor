
export async function buildDotNetUnivariateColorSizeRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUnivariateColorSizeRendererResultGenerated } =
        await import('./univariateColorSizeRendererResult.gb');
    return await buildDotNetUnivariateColorSizeRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsUnivariateColorSizeRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUnivariateColorSizeRendererResultGenerated } =
        await import('./univariateColorSizeRendererResult.gb');
    return await buildJsUnivariateColorSizeRendererResultGenerated(dotNetObject, layerId, viewId);
}
