
export async function buildDotNetIAssociationsLayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAssociationsLayerUnionGenerated } = await import('./iAssociationsLayerUnion.gb');
    return await buildDotNetIAssociationsLayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAssociationsLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAssociationsLayerUnionGenerated } = await import('./iAssociationsLayerUnion.gb');
    return await buildJsIAssociationsLayerUnionGenerated(dotNetObject, layerId, viewId);
}
