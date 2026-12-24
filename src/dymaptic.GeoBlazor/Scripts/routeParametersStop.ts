
export async function buildDotNetRouteParametersStop(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteParametersStopGenerated } = await import('./routeParametersStop.gb');
    return await buildDotNetRouteParametersStopGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteParametersStop(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteParametersStopGenerated } = await import('./routeParametersStop.gb');
    return await buildJsRouteParametersStopGenerated(dotNetObject, layerId, viewId);
}
