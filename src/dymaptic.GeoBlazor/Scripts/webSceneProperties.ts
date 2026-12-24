
export async function buildDotNetWebSceneProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWebScenePropertiesGenerated } = await import('./webSceneProperties.gb');
    return await buildDotNetWebScenePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsWebSceneProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWebScenePropertiesGenerated } = await import('./webSceneProperties.gb');
    return await buildJsWebScenePropertiesGenerated(dotNetObject, layerId, viewId);
}
