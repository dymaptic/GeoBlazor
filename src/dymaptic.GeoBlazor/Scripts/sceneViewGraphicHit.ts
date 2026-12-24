export async function buildDotNetSceneViewGraphicHit(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSceneViewGraphicHitGenerated } = await import('./sceneViewGraphicHit.gb');
    return await buildDotNetSceneViewGraphicHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsSceneViewGraphicHit(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSceneViewGraphicHitGenerated } = await import('./sceneViewGraphicHit.gb');
    return await buildJsSceneViewGraphicHitGenerated(dotNetObject, layerId, viewId);
}
