export async function buildDotNetSceneViewRouteHit(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSceneViewRouteHitGenerated } = await import('./sceneViewRouteHit.gb');
    return await buildDotNetSceneViewRouteHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsSceneViewRouteHit(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSceneViewRouteHitGenerated } = await import('./sceneViewRouteHit.gb');
    return await buildJsSceneViewRouteHitGenerated(dotNetObject, layerId, viewId);
}
