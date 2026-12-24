export async function buildJsWebsceneInitialViewProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWebsceneInitialViewPropertiesGenerated } = await import('./websceneInitialViewProperties.gb');
    return await buildJsWebsceneInitialViewPropertiesGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetWebsceneInitialViewProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWebsceneInitialViewPropertiesGenerated } = await import('./websceneInitialViewProperties.gb');
    return await buildDotNetWebsceneInitialViewPropertiesGenerated(jsObject, layerId, viewId);
}
