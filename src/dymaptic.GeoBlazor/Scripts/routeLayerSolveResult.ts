
export async function buildDotNetRouteLayerSolveResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteLayerSolveResultGenerated } = await import('./routeLayerSolveResult.gb');
    return await buildDotNetRouteLayerSolveResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteLayerSolveResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteLayerSolveResultGenerated } = await import('./routeLayerSolveResult.gb');
    return await buildJsRouteLayerSolveResultGenerated(dotNetObject, layerId, viewId);
}
