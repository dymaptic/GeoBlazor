export async function buildJsBuildingSublayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingSublayerGenerated } = await import('./buildingSublayer.gb');
    return await buildJsBuildingSublayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetBuildingSublayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingSublayerGenerated } = await import('./buildingSublayer.gb');
    return await buildDotNetBuildingSublayerGenerated(jsObject, layerId, viewId);
}
