
export async function buildDotNetRouteHit(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetRouteHitGenerated } = await import('./routeHit.gb');
    return await buildDotNetRouteHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteHit(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsRouteHitGenerated } = await import('./routeHit.gb');
    return await buildJsRouteHitGenerated(dotNetObject, layerId, viewId);
}
