
export async function buildDotNetRouteParametersPolygonBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteParametersPolygonBarrierGenerated } = await import('./routeParametersPolygonBarrier.gb');
    return await buildDotNetRouteParametersPolygonBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteParametersPolygonBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteParametersPolygonBarrierGenerated } = await import('./routeParametersPolygonBarrier.gb');
    return await buildJsRouteParametersPolygonBarrierGenerated(dotNetObject, layerId, viewId);
}
