
export async function buildDotNetIBuildingSublayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIBuildingSublayerUnionGenerated } = await import('./iBuildingSublayerUnion.gb');
    return await buildDotNetIBuildingSublayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIBuildingSublayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIBuildingSublayerUnionGenerated } = await import('./iBuildingSublayerUnion.gb');
    return await buildJsIBuildingSublayerUnionGenerated(dotNetObject, layerId, viewId);
}
