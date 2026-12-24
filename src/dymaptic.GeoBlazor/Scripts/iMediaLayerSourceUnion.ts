
export async function buildDotNetIMediaLayerSourceUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIMediaLayerSourceUnionGenerated } = await import('./iMediaLayerSourceUnion.gb');
    return await buildDotNetIMediaLayerSourceUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIMediaLayerSourceUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIMediaLayerSourceUnionGenerated } = await import('./iMediaLayerSourceUnion.gb');
    return await buildJsIMediaLayerSourceUnionGenerated(dotNetObject, layerId, viewId);
}
