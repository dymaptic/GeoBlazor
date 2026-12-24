
export async function buildDotNetRouteParametersPointBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteParametersPointBarrierGenerated } = await import('./routeParametersPointBarrier.gb');
    return await buildDotNetRouteParametersPointBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteParametersPointBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteParametersPointBarrierGenerated } = await import('./routeParametersPointBarrier.gb');
    return await buildJsRouteParametersPointBarrierGenerated(dotNetObject, layerId, viewId);
}
