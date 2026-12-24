
export async function buildDotNetSceneGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSceneGraphicOriginGenerated } = await import('./sceneGraphicOrigin.gb');
    return await buildDotNetSceneGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsSceneGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSceneGraphicOriginGenerated } = await import('./sceneGraphicOrigin.gb');
    return await buildJsSceneGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
