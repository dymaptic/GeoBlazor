
export async function buildDotNetSceneLayerCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetSceneLayerCapabilitiesGenerated } = await import('./sceneLayerCapabilities.gb');
    return await buildDotNetSceneLayerCapabilitiesGenerated(jsObject);
}

export async function buildJsSceneLayerCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsSceneLayerCapabilitiesGenerated } = await import('./sceneLayerCapabilities.gb');
    return await buildJsSceneLayerCapabilitiesGenerated(dotNetObject);
}
