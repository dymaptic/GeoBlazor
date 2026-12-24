export async function buildJsCreateFeaturesCreationInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCreateFeaturesCreationInfoGenerated } = await import('./createFeaturesCreationInfo.gb');
    return await buildJsCreateFeaturesCreationInfoGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetCreateFeaturesCreationInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCreateFeaturesCreationInfoGenerated } = await import('./createFeaturesCreationInfo.gb');
    return await buildDotNetCreateFeaturesCreationInfoGenerated(jsObject, layerId, viewId);
}
