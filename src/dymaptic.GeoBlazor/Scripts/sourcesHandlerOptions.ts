
export async function buildDotNetSourcesHandlerOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSourcesHandlerOptionsGenerated } = await import('./sourcesHandlerOptions.gb');
    return await buildDotNetSourcesHandlerOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSourcesHandlerOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSourcesHandlerOptionsGenerated } = await import('./sourcesHandlerOptions.gb');
    return await buildJsSourcesHandlerOptionsGenerated(dotNetObject, layerId, viewId);
}
