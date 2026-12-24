
export async function buildDotNetSceneViewProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSceneViewPropertiesGenerated } = await import('./sceneViewProperties.gb');
    return await buildDotNetSceneViewPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSceneViewProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSceneViewPropertiesGenerated } = await import('./sceneViewProperties.gb');
    return await buildJsSceneViewPropertiesGenerated(dotNetObject, layerId, viewId);
}
