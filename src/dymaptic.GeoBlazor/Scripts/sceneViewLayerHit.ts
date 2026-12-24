
export async function buildDotNetSceneViewLayerHit(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSceneViewLayerHitGenerated } = await import('./sceneViewLayerHit.gb');
    return await buildDotNetSceneViewLayerHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsSceneViewLayerHit(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSceneViewLayerHitGenerated } = await import('./sceneViewLayerHit.gb');
    return await buildJsSceneViewLayerHitGenerated(dotNetObject, layerId, viewId);
}
