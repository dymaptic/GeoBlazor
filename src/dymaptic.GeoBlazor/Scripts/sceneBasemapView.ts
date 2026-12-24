
export async function buildDotNetSceneBasemapView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSceneBasemapViewGenerated } = await import('./sceneBasemapView.gb');
    return await buildDotNetSceneBasemapViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsSceneBasemapView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSceneBasemapViewGenerated } = await import('./sceneBasemapView.gb');
    return await buildJsSceneBasemapViewGenerated(dotNetObject, layerId, viewId);
}
