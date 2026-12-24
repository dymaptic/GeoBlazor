
export async function buildDotNetISelectableParentLayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISelectableParentLayerUnionGenerated } = await import('./iSelectableParentLayerUnion.gb');
    return await buildDotNetISelectableParentLayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsISelectableParentLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISelectableParentLayerUnionGenerated } = await import('./iSelectableParentLayerUnion.gb');
    return await buildJsISelectableParentLayerUnionGenerated(dotNetObject, layerId, viewId);
}
