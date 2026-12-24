
export async function buildDotNetRouteResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteResultGenerated } = await import('./routeResult.gb');
    return await buildDotNetRouteResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteResultGenerated } = await import('./routeResult.gb');
    return await buildJsRouteResultGenerated(dotNetObject, layerId, viewId);
}
