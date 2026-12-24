
export async function buildDotNetRouteParametersPolylineBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteParametersPolylineBarrierGenerated } = await import('./routeParametersPolylineBarrier.gb');
    return await buildDotNetRouteParametersPolylineBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteParametersPolylineBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteParametersPolylineBarrierGenerated } = await import('./routeParametersPolylineBarrier.gb');
    return await buildJsRouteParametersPolylineBarrierGenerated(dotNetObject, layerId, viewId);
}
